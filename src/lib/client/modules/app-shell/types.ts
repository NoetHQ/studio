import type { Snippet } from 'svelte';

export type NavRouteType =
  | '/(curator)/sources'
  | '/(curator)/scans'
  | '/(curator)/items'
  | '/(curator)/registry'
  | '/(composer)/stories'
  | '/(composer)/ranking'
  | '/(editions)/editions'
  | '/(editions)/layouts'
  | '/(editions)/print-settings'
  | '/(editions)/themes'
  | '/(agents)/agents';

export type NavCountType = 'sources' | 'failingScans' | 'items' | 'stories';

export type NavItemType = {
  label: string;
  route: NavRouteType;
  svg: string;
  count?: NavCountType;
};

export type NavSectionType = {
  label: string;
  items: NavItemType[];
};

export type AppShellProps = {
  children: Snippet;
};

export type ComingSoonProps = {
  title: string;
};
