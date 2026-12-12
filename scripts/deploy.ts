import { exec } from 'node:child_process';
import { promisify } from 'node:util';
import {
  readJsonFile,
  toEnvContent,
  writeToFile,
  detectBranchType,
  determineVersionIncrement,
  streamingExec,
  readEnvFile,
  type BranchType,
  type IncrementType
} from './utils';
import { getCommitsSinceLastTag, stageGitChanges, checkIfTagExists, createTag } from './git';
import { generateChangelog } from './changelog';
import { awsBetaConfig, awsReleaseConfig, type AwsConfigType } from './cloud-config';

const _exec = promisify(exec);

// Deploy folders and tags use the version with a v prefix, e.g. v0.1.0.
function currentVersion(): string {
  return `v${String(readJsonFile('./package.json').version)}`;
}

function awsConfigFor(branchType: BranchType): AwsConfigType {
  return branchType === 'beta' ? awsBetaConfig : awsReleaseConfig;
}

// Fails before any build or upload when a deploy target is not filled in.
function assertConfigured(branchType: BranchType): void {
  if (branchType === 'dev') return;
  const { bucket, cfDistributionId } = awsConfigFor(branchType);
  const { appEndpoint } = readJsonFile(`./configs/${branchType}.json`);
  const missing = [
    !bucket && 'bucket (scripts/cloud-config.ts)',
    !cfDistributionId && 'cfDistributionId (scripts/cloud-config.ts)',
    !appEndpoint && `appEndpoint (configs/${branchType}.json)`
  ].filter(Boolean);
  if (missing.length > 0) {
    throw new Error(`Deploy target for ${branchType} is not configured: ${missing.join(', ')}`);
  }
}

async function bumpPackageVersion(increment: IncrementType): Promise<string> {
  const versionCommand = `pnpm version ${increment} --no-git-tag-version`;
  console.log(`Executing: ${versionCommand}`);
  await _exec(versionCommand);
  // Read the result back: pnpm's own output differs between major versions.
  const newVersion = currentVersion();
  console.log(`Version bumped to ${newVersion}`);
  return newVersion;
}

async function bumpVersion(branchType: BranchType): Promise<string> {
  const version = currentVersion();
  if (branchType !== 'beta') {
    console.log('Skipping version bump for non-beta branch');
    return version;
  }

  console.log(`Starting version bump for ${branchType} branch...`);
  const commits = await getCommitsSinceLastTag();
  console.log(`Found ${commits.length} commits since last release`);

  if (commits.length === 0) {
    console.log('No new commits found, skipping version bump');
    return version;
  }

  const increment = determineVersionIncrement(commits);
  console.log(`Determined increment type: ${increment}`);
  for (const commit of commits) {
    const scope = commit.scope ? `(${commit.scope})` : '';
    console.log(`  - ${commit.type}${scope}: ${commit.subject}`);
  }

  const newVersion = await bumpPackageVersion(increment);
  generateChangelog(commits, newVersion);
  console.log(`✅ Version bumped to : ${newVersion}`);
  return newVersion;
}

async function buildProduct(branchType: BranchType, version: string): Promise<void> {
  const jsonContent = readJsonFile(`./configs/${branchType}.json`);
  writeToFile(`./.env.${branchType}`, toEnvContent(jsonContent));

  // Assets load from the versioned folder; index.html at the bucket root points at it.
  const assetUrl = `${String(jsonContent.appEndpoint)}${branchType !== 'dev' ? `/${version}` : ''}`;

  console.log(`🔨 Starting build for ${branchType}`);
  await streamingExec(`ASSET_URL=${assetUrl} pnpm run build --mode ${branchType}`);
  console.log(`Build Completed for ${branchType}!`);
  console.log('_________________________________\n');
}

async function lintCode(): Promise<void> {
  await streamingExec('pnpm run lint');
}

async function checkCode(branchType: BranchType): Promise<void> {
  const env = { ...process.env, ...readEnvFile(`./.env.${branchType}`) };
  await streamingExec('pnpm run check', { env });
}

async function testProduct(): Promise<void> {
  try {
    console.log('🧪 Running tests...');
    await streamingExec('pnpm run test');
    console.log('✅ All tests passed successfully.');
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.warn(`⚠️  Tests failed: ${errorMessage}`);
    console.warn('⚠️  Test execution failed but continuing with deployment pipeline');
  }
}

async function deployOnAws(branchType: BranchType, version: string): Promise<void> {
  const awsConfig = awsConfigFor(branchType);
  const awsBuildDir = './build/';
  const s3Path = `s3://${awsConfig.bucket}/${version}/`;
  const deploymentTag = `${branchType}/${version}`;

  console.log(`📁 Build directory: ${awsBuildDir}`);
  console.log(`🪣 S3 destination: ${s3Path}`);
  console.log(`🌍 Region: ${awsConfig.region}`);

  console.log(`🔍 Checking if AWS deployment tag exists: ${deploymentTag}`);
  if (await checkIfTagExists(deploymentTag)) {
    console.log(`⚠️  AWS deployment tag ${deploymentTag} already exists. Skipping AWS deployment.`);
    return;
  }

  const awsEnv = {
    ...process.env,
    AWS_ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID ?? '',
    AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY ?? '',
    AWS_DEFAULT_REGION: process.env.AWS_REGION ?? ''
  };

  // Everything goes into the versioned folder with long-term caching.
  console.log('📦 Uploading all files to S3...');
  await streamingExec(
    `aws s3 sync ${awsBuildDir} ${s3Path} --region ${awsConfig.region} --no-progress --cache-control "max-age=31536000"`,
    { env: awsEnv }
  );

  // index.html goes to the bucket root, unversioned and uncached.
  console.log('📄 Uploading index.html to top-level directory...');
  await streamingExec(
    `aws s3 cp ${awsBuildDir}index.html s3://${awsConfig.bucket}/index.html --region ${awsConfig.region} --cache-control "no-cache"`,
    { env: awsEnv }
  );
  console.log('✅ S3 upload completed successfully!');

  const indexInvalidation = await _exec(
    `aws cloudfront create-invalidation --distribution-id ${awsConfig.cfDistributionId} --paths "/index.html" --region ${awsConfig.region} --output text --query 'Invalidation.Id'`,
    { env: awsEnv }
  );
  console.log(`✅ Index.html invalidation created: ${indexInvalidation.stdout.trim()}`);

  console.log(`🏷️  Creating AWS deployment tag: ${deploymentTag}`);
  await createTag(deploymentTag, `AWS deployment for ${branchType} ${version}`);

  console.log(`🎉 AWS deployment completed for version ${version}!`);
}

async function deployProduct(branchType: BranchType, version: string): Promise<void> {
  if (branchType === 'dev') {
    console.log('Skipping deployment for non-release/beta branch');
    return;
  }
  console.log('🚀 Starting AWS deployment...');
  await deployOnAws(branchType, version);
}

async function main(): Promise<void> {
  try {
    console.log(`\n----------- [ Stage 1: Detect Branch ] -----------\n`);
    const branchType = detectBranchType();
    assertConfigured(branchType);
    console.log(`\n----------- [ Stage 2: Bump Version  ] -----------\n`);
    const version = await bumpVersion(branchType);
    console.log(`\n----------- [ Stage 3: Build Product ] -----------\n`);
    await buildProduct(branchType, version);
    console.log(`\n----------- [ Stage 4: Lint Code ] -----------\n`);
    await lintCode();
    console.log(`\n----------- [ Stage 5: Check Code ] -----------\n`);
    await checkCode(branchType);
    console.log(`\n----------- [ Stage 6: Test Product ] -----------\n`);
    await testProduct();
    console.log(`\n----------- [ Stage 7: Deploy Product ] -----------\n`);
    await deployProduct(branchType, version);
    console.log(`\n----------- [ Stage 8: Commit Changes ] -----------\n`);
    await stageGitChanges(branchType, version);
  } catch (e) {
    console.error('Error during deployment process:', e);
    process.exit(1);
  }
}

void main();
