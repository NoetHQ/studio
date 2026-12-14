import fs from 'node:fs';
import { spawn } from 'node:child_process';

export type BranchType = 'release' | 'beta' | 'dev';
export type IncrementType = 'patch' | 'minor' | 'major';

export type CommitInfoType = {
  readonly hash: string;
  readonly subject: string;
  readonly type: string;
  readonly scope?: string;
  readonly breaking: boolean;
  readonly author: string;
  readonly date: string;
};

export type ExecResultType = { readonly stdout: string; readonly stderr: string };

function toCapsSnakeCase(str: string): string {
  return str
    .replace(/([a-z])([A-Z])/g, '$1_$2')
    .replace(/[\s-]+/g, '_')
    .toUpperCase();
}

export function readJsonFile(filePath: string): Record<string, unknown> {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as Record<string, unknown>;
  } catch (e) {
    throw new Error(`Error reading or parsing JSON file at ${filePath}: ${String(e)}`, {
      cause: e
    });
  }
}

export function toEnvContent(json: Record<string, unknown>): string {
  return Object.entries(json)
    .map(([key, value]) => `PUBLIC_${toCapsSnakeCase(key)}=${String(value)}`)
    .join('\n');
}

export function writeToFile(filePath: string, content: string): void {
  try {
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`✏️  Successfully wrote to ${filePath}`);
  } catch (e) {
    throw new Error(`Error writing to file at ${filePath}: ${String(e)}`, { cause: e });
  }
}

export function readEnvFile(filePath: string): Record<string, string> {
  try {
    const env: Record<string, string> = {};
    for (const line of fs.readFileSync(filePath, 'utf-8').split('\n')) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) {
        continue;
      }
      const [key, ...valueParts] = trimmed.split('=');
      if (key && valueParts.length > 0) {
        env[key.trim()] = valueParts.join('=').trim();
      }
    }
    return env;
  } catch (e) {
    throw new Error(`Error reading env file at ${filePath}: ${String(e)}`, { cause: e });
  }
}

export function detectBranchType(): BranchType {
  const branchName = process.env.BRANCH_NAME;
  console.log('Detected branch name:', branchName);

  if (typeof branchName !== 'string') {
    throw new Error('Unable to determine branch type');
  }
  if (branchName === 'release' || branchName === 'beta') {
    return branchName;
  }
  return 'dev';
}

export function parseCommitMessage(
  hash: string,
  subject: string,
  author: string,
  date: string
): CommitInfoType {
  const match = /^(\w+)(?:\(([^)]+)\))?(!?):\s*(.+)$/.exec(subject);
  const breakingNote = subject.includes('BREAKING CHANGE');

  if (match) {
    const [, type, scope, breaking, description] = match;
    return {
      hash,
      subject: description,
      type,
      scope,
      breaking: !!breaking || breakingNote,
      author,
      date
    };
  }

  return { hash, subject, type: 'chore', breaking: breakingNote, author, date };
}

export function determineVersionIncrement(commits: readonly CommitInfoType[]): IncrementType {
  if (commits.some((c) => c.breaking)) {
    return 'major';
  }
  if (commits.some((c) => c.type === 'feat')) {
    return 'minor';
  }
  return 'patch';
}

export function streamingExec(
  command: string,
  options?: { env?: NodeJS.ProcessEnv }
): Promise<ExecResultType> {
  return new Promise((resolve, reject) => {
    console.log(`> ${command}`);

    const child = spawn('sh', ['-c', command], {
      stdio: ['pipe', 'pipe', 'pipe'],
      env: options?.env ?? process.env
    });

    let stdout = '';
    let stderr = '';

    child.stdout.on('data', (data: Buffer) => {
      const output = data.toString();
      stdout += output;
      process.stdout.write(output);
    });

    child.stderr.on('data', (data: Buffer) => {
      const output = data.toString();
      stderr += output;
      process.stderr.write(output);
    });

    child.on('close', (code) => {
      if (code === 0) {
        resolve({ stdout, stderr });
      } else {
        reject(new Error(`Command failed with exit code ${code}: ${command}`));
      }
    });

    child.on('error', reject);
  });
}
