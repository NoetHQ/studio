import alertTriangle from '#assets/icons/alert-triangle.svg?raw';
import atSign from '#assets/icons/at-sign.svg?raw';
import checkCircle from '#assets/icons/check-circle.svg?raw';
import globe from '#assets/icons/globe.svg?raw';
import mail from '#assets/icons/mail.svg?raw';
import mic from '#assets/icons/mic.svg?raw';
import pauseCircle from '#assets/icons/pause-circle.svg?raw';
import refresh from '#assets/icons/refresh.svg?raw';
import rss from '#assets/icons/rss.svg?raw';
import xCircle from '#assets/icons/x-circle.svg?raw';
import youtube from '#assets/icons/youtube.svg?raw';
import type {
  SourceCategoryType,
  SourceHealthFilterType,
  SourceHealthType,
  SourceSortType,
  SourceType
} from '#generated';
import type {
  CategoryInfoType,
  OptionType,
  SourceFiltersType,
  SourceStatusType,
  SourcesTabType
} from './types';

export const PAGE_SIZE = 12;

const FILTER_PARAMS = ['category', 'health', 'sort', 'q'];

export const CATEGORIES: CategoryInfoType[] = [
  { id: 'rss', label: 'RSS', hint: 'Full or partial feeds', svg: rss },
  { id: 'website', label: 'Website', hint: 'HTML pages, scraped', svg: globe },
  { id: 'x', label: 'X', hint: 'Accounts, collected on a device', svg: atSign },
  { id: 'youtube', label: 'YouTube', hint: 'Channels and transcripts', svg: youtube },
  { id: 'newsletter', label: 'Newsletter', hint: 'Email, including Substack', svg: mail },
  { id: 'podcast', label: 'Podcast', hint: 'Spotify and podcast feeds', svg: mic }
];

export const HEALTH_ORDER: SourceHealthType[] = ['healthy', 'failing', 'degraded', 'disabled'];

export const HEALTH_OPTIONS: OptionType<SourceHealthFilterType>[] = [
  { id: 'all', label: 'Health: All' },
  { id: 'healthy', label: 'Health: Healthy' },
  { id: 'failing', label: 'Health: Failing' },
  { id: 'degraded', label: 'Health: Degraded' },
  { id: 'disabled', label: 'Health: Disabled' }
];

export const SORT_OPTIONS: OptionType<SourceSortType>[] = [
  { id: 'lastScan', label: 'Sort: Last scan' },
  { id: 'name', label: 'Sort: Name' },
  { id: 'health', label: 'Sort: Health' }
];

export const STATUS_INFO: Record<SourceStatusType, { label: string; svg: string }> = {
  healthy: { label: 'Healthy', svg: checkCircle },
  degraded: { label: 'Degraded', svg: alertTriangle },
  failing: { label: 'Failing', svg: xCircle },
  disabled: { label: 'Disabled', svg: pauseCircle },
  scanning: { label: 'Scanning now', svg: refresh }
};

export function categoryLabel(category: SourceCategoryType): string {
  return CATEGORIES.find((c) => c.id === category)?.label ?? category;
}

export function sourceStatus(source: SourceType): SourceStatusType {
  if (!source.enabled) {
    return 'disabled';
  }
  return source.isScanning ? 'scanning' : source.health;
}

export function pick<Value extends string>(
  options: { id: Value }[],
  raw: string | null | undefined,
  fallback: Value
): Value {
  return options.find((o) => o.id === raw)?.id ?? fallback;
}

export function readFilters(params: Pick<URLSearchParams, 'get'>): SourceFiltersType {
  const category = params.get('category');
  return {
    category: CATEGORIES.find((c) => c.id === category)?.id ?? null,
    health: pick(HEALTH_OPTIONS, params.get('health'), 'all'),
    sort: pick(SORT_OPTIONS, params.get('sort'), 'lastScan'),
    search: params.get('q') ?? ''
  };
}

export function filtersQuery(currentSearch: string, filters: SourceFiltersType): string {
  const params = new URLSearchParams(currentSearch);
  for (const key of FILTER_PARAMS) {
    params.delete(key);
  }
  if (filters.category) {
    params.set('category', filters.category);
  }
  if (filters.health !== 'all') {
    params.set('health', filters.health);
  }
  if (filters.sort !== 'lastScan') {
    params.set('sort', filters.sort);
  }
  if (filters.search.trim()) {
    params.set('q', filters.search);
  }
  return params.toString();
}

export function isFiltered(filters: SourceFiltersType): boolean {
  return filters.category !== null || filters.health !== 'all' || filters.search.trim() !== '';
}

export function readTab(params: Pick<URLSearchParams, 'get'>): SourcesTabType {
  return params.get('tab') === 'devices' ? 'devices' : 'sources';
}

export function tabQuery(currentSearch: string, tab: SourcesTabType): string {
  const params = new URLSearchParams(currentSearch);
  if (tab === 'devices') {
    params.set('tab', 'devices');
  } else {
    params.delete('tab');
  }
  return params.toString();
}

export function formatAgo(iso: string | null, now: number): string {
  if (!iso) {
    return 'Never scanned';
  }
  const minutes = Math.max(0, Math.floor((now - Date.parse(iso)) / 60_000));
  if (minutes < 1) {
    return 'Just now';
  }
  if (minutes < 60) {
    return `${minutes} min ago`;
  }
  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours} h ago`;
  }
  const days = Math.floor(hours / 24);
  return days === 1 ? '1 day ago' : `${days} days ago`;
}
