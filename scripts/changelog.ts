import { writeFileSync, mkdirSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { CommitInfoType } from './utils';

const CHANGELOGS_BASE_DIR = './changelogs';

const COMMIT_TYPE_MAP: Record<string, string> = {
  feat: 'Features',
  fix: 'Bug Fixes',
  docs: 'Documentation',
  test: 'Tests',
  build: 'Build System',
  refactor: 'Code Refactoring',
  perf: 'Performance Improvements',
  chore: 'Chores'
};

// One file per month: changelogs/YYYY-MM.md
export function getChangelogFilePath(): string {
  const now = new Date();
  const year = now.getFullYear().toString();
  const month = (now.getMonth() + 1).toString().padStart(2, '0');

  if (!existsSync(CHANGELOGS_BASE_DIR)) {
    mkdirSync(CHANGELOGS_BASE_DIR, { recursive: true });
  }

  return join(CHANGELOGS_BASE_DIR, `${year}-${month}.md`);
}

function groupCommitsByType(commits: readonly CommitInfoType[]): Map<string, CommitInfoType[]> {
  const grouped = new Map<string, CommitInfoType[]>();
  for (const commit of commits) {
    const group = grouped.get(commit.type) ?? [];
    group.push(commit);
    grouped.set(commit.type, group);
  }
  return grouped;
}

function formatCommitEntry(commit: CommitInfoType): string {
  const scopeText = commit.scope ? `**${commit.scope}**: ` : '';
  const dateText = new Date(commit.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  return `- ${scopeText}${commit.subject}\n  - *by ${commit.author}* on ${dateText}\n  - Commit: \`${commit.hash.substring(0, 8)}\``;
}

function formatSection(title: string, commits: readonly CommitInfoType[]): string {
  return `### ${title}\n\n${commits.map((c) => `${formatCommitEntry(c)}\n\n`).join('')}`;
}

function generateChangelogContent(commits: readonly CommitInfoType[], newVersion: string): string {
  const grouped = groupCommitsByType(commits);
  const releaseDate = new Date().toISOString().split('T')[0];

  let content = `# Release ${newVersion}\n\n`;
  content += `**Release Date:** ${releaseDate}\n`;
  content += `**Total Commits:** ${commits.length}\n\n`;

  content += `## Summary\n\n`;
  content +=
    [...grouped]
      .map(([type, list]) => `- ${COMMIT_TYPE_MAP[type] ?? type}: ${list.length} changes`)
      .join('\n') + '\n\n';

  content += `## Changes\n\n`;
  for (const [type, title] of Object.entries(COMMIT_TYPE_MAP)) {
    const list = grouped.get(type);
    if (list?.length) content += formatSection(title, list);
  }
  for (const [type, list] of grouped) {
    if (!(type in COMMIT_TYPE_MAP)) {
      content += formatSection(type.charAt(0).toUpperCase() + type.slice(1), list);
    }
  }

  return content;
}

export function generateChangelog(commits: readonly CommitInfoType[], newVersion: string): void {
  const changelogPath = getChangelogFilePath();
  const newContent = generateChangelogContent(commits, newVersion);

  let finalContent: string;
  if (existsSync(changelogPath)) {
    finalContent = `${newContent}\n---\n\n${readFileSync(changelogPath, 'utf-8')}`;
    console.log(`📝 Appending to existing changelog: ${changelogPath}`);
  } else {
    const monthYear = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
    finalContent = `# Changelog - ${monthYear}\n\n${newContent}`;
    console.log(`📝 Creating new monthly changelog: ${changelogPath}`);
  }

  writeFileSync(changelogPath, finalContent);
  console.log(`✅ Changelog updated at: ${changelogPath} (${commits.length} commits)`);
}
