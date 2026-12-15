import agents from '#assets/icons/agents.svg?raw';
import editions from '#assets/icons/editions.svg?raw';
import items from '#assets/icons/items.svg?raw';
import layouts from '#assets/icons/layouts.svg?raw';
import printSettings from '#assets/icons/print-settings.svg?raw';
import ranking from '#assets/icons/ranking.svg?raw';
import registry from '#assets/icons/registry.svg?raw';
import scans from '#assets/icons/scans.svg?raw';
import sources from '#assets/icons/sources.svg?raw';
import stories from '#assets/icons/stories.svg?raw';
import themes from '#assets/icons/themes.svg?raw';
import type { NavSectionType } from './types';

export const NAV_SECTIONS: NavSectionType[] = [
  {
    label: 'Curator',
    items: [
      { label: 'Sources', route: '/(curator)/sources', svg: sources, count: 'sources' },
      { label: 'Scans', route: '/(curator)/scans', svg: scans, count: 'failingScans' },
      { label: 'Items', route: '/(curator)/items', svg: items, count: 'items' },
      { label: 'Registry', route: '/(curator)/registry', svg: registry }
    ]
  },
  {
    label: 'Composer',
    items: [
      { label: 'Stories', route: '/(composer)/stories', svg: stories, count: 'stories' },
      { label: 'Ranking', route: '/(composer)/ranking', svg: ranking }
    ]
  },
  {
    label: 'Edition Builder',
    items: [
      { label: 'Editions', route: '/(editions)/editions', svg: editions },
      { label: 'Layouts', route: '/(editions)/layouts', svg: layouts },
      { label: 'Print settings', route: '/(editions)/print-settings', svg: printSettings },
      { label: 'Themes', route: '/(editions)/themes', svg: themes }
    ]
  },
  {
    label: 'Agents',
    items: [{ label: 'Agents', route: '/(agents)/agents', svg: agents }]
  }
];

export function isActive(currentPath: string, path: string): boolean {
  return currentPath === path || currentPath.startsWith(`${path}/`);
}

export function formatCount(count: number): string {
  if (count < 1000) {
    return String(count);
  }
  return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}k`;
}
