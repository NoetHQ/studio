import { exec } from 'node:child_process';
import { existsSync } from 'node:fs';
import { promisify } from 'node:util';
import { parseCommitMessage, type BranchType, type CommitInfoType } from './utils';
import { getChangelogFilePath } from './changelog';

const _exec = promisify(exec);

const LOG_FORMAT = '--pretty=format:"%H|%s|%an|%ai"';

function parseLog(gitLog: string): CommitInfoType[] {
  if (!gitLog.trim()) {
    return [];
  }
  return gitLog
    .trim()
    .split('\n')
    .map((line) => {
      const [hash, subject, author, date] = line.split('|');
      return parseCommitMessage(hash, subject, author, date);
    });
}

export async function getCommitsSinceLastTag(): Promise<CommitInfoType[]> {
  try {
    const { stdout: lastTag } = await _exec(
      'git describe --tags --abbrev=0 2>/dev/null || echo ""'
    );
    const tagRef = lastTag.trim() || 'HEAD~10';
    const { stdout } = await _exec(`git log ${tagRef}..HEAD ${LOG_FORMAT} --reverse`);
    return parseLog(stdout);
  } catch (error) {
    console.log('No previous tags found, getting recent commits...', { error });
    const { stdout } = await _exec(`git log ${LOG_FORMAT} --reverse -10`);
    return parseLog(stdout);
  }
}

export async function stageGitChanges(branchType: BranchType, version: string): Promise<void> {
  if (branchType !== 'beta') {
    console.log('No git operations needed for non beta branch');
    return;
  }

  const changelogPath = getChangelogFilePath();
  await _exec('git add package.json');
  if (existsSync(changelogPath)) {
    await _exec(`git add ${changelogPath}`);
    console.log(`📝 Added changelog file to git: ${changelogPath}`);
  } else {
    console.warn(`⚠️  Changelog file not found: ${changelogPath}`);
  }
  try {
    await _exec('git diff --cached --quiet');
    console.log('No version changes to commit');
  } catch {
    await _exec(`git commit -m "chore: ${branchType} deploy ${version}"`);
  }
}

export async function checkIfTagExists(tagName: string): Promise<boolean> {
  try {
    await _exec(`git rev-parse --verify ${tagName} 2>/dev/null`);
    return true;
  } catch {
    return false;
  }
}

export async function createTag(tagName: string, message?: string): Promise<void> {
  await _exec(message ? `git tag -a ${tagName} -m "${message}"` : `git tag ${tagName}`);
  console.log(`✅ Tag created: ${tagName}`);
}
