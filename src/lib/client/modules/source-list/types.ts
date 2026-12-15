import type { Snippet } from 'svelte';
import type {
  SourceCategoryType,
  SourceCountsType,
  SourceHealthFilterType,
  SourceHealthType,
  SourceSortType,
  SourceType
} from '#generated';

export type SourceFiltersType = {
  category: SourceCategoryType | null;
  health: SourceHealthFilterType;
  sort: SourceSortType;
  search: string;
};

export type SourceStatusType = SourceHealthType | 'scanning';

export type SourcesTabType = 'sources' | 'devices';

export type OptionType<Value extends string> = {
  id: Value;
  label: string;
};

export type CategoryInfoType = {
  id: SourceCategoryType;
  label: string;
  hint: string;
  svg: string;
};

export type SourceListPageProps = {
  onadd: (category: SourceCategoryType | null) => void;
  onimport: () => void;
  onopen: (sourceId: string) => void;
  onscans: () => void;
  devices?: Snippet;
};

export type SourcesEmptyProps = {
  onadd: (category: SourceCategoryType | null) => void;
  onimport: () => void;
};

export type SourceHealthSummaryProps = {
  counts: SourceCountsType;
  onscans: () => void;
};

export type SourcesHeaderProps = {
  lede?: string;
  onadd: () => void;
  onimport: () => void;
  summary?: Snippet;
};

export type SourceFiltersProps = {
  filters: SourceFiltersType;
  counts: SourceCountsType | null;
  onchange: (change: Partial<SourceFiltersType>) => void;
};

export type SourceTableProps = {
  sources: SourceType[];
  isLoaded: boolean;
  isLoading: boolean;
  isFiltered: boolean;
  onopen: (sourceId: string) => void;
  ontoggle: (sourceId: string, enabled: boolean) => void;
  onclear: () => void;
};
