import type { SourceCountsType, SourceListResponseType, SourceType } from '#generated';
import type { SourceFiltersType } from './types';

type SourceRequestType = {
  filters: SourceFiltersType;
  pageIndex: number;
};

type SourcesStore = {
  data: SourceType[];
  counts: SourceCountsType | null;
  cursors: (string | null)[];
  pageIndex: number;
  hasMore: boolean;
  lastRequest: SourceRequestType | null;
  isLoaded: boolean;
  showLoader: boolean;
  loadError: string | null;
  toggleError: string | null;
};

const initial = (): SourcesStore => ({
  data: [],
  counts: null,
  cursors: [null],
  pageIndex: 0,
  hasMore: false,
  lastRequest: null,
  isLoaded: false,
  showLoader: false,
  loadError: null,
  toggleError: null
});

const state = $state<SourcesStore>(initial());

export const sourcesStore = {
  get data() {
    return state.data;
  },
  get counts() {
    return state.counts;
  },
  get pageIndex() {
    return state.pageIndex;
  },
  get hasMore() {
    return state.hasMore;
  },
  get lastRequest() {
    return state.lastRequest;
  },
  get isLoaded() {
    return state.isLoaded;
  },
  get showLoader() {
    return state.showLoader;
  },
  get loadError() {
    return state.loadError;
  },
  get toggleError() {
    return state.toggleError;
  },
  cursorFor(pageIndex: number): string | null {
    return state.cursors[pageIndex] ?? null;
  }
};

export function setLoading(request: SourceRequestType, quiet: boolean): void {
  state.lastRequest = request;
  if (!quiet) {
    state.showLoader = true;
    state.loadError = null;
  }
}

export function setSources(response: SourceListResponseType, pageIndex: number): void {
  state.data = response.items;
  state.counts = response.counts;
  state.pageIndex = pageIndex;
  state.hasMore = response.page.hasMore;
  state.cursors = [...state.cursors.slice(0, pageIndex + 1), response.page.nextCursor];
  state.isLoaded = true;
  state.showLoader = false;
  state.loadError = null;
}

export function setLoadError(message: string): void {
  state.showLoader = false;
  state.loadError = message;
}

export function setToggleError(message: string | null): void {
  state.toggleError = message;
}

export function setSourceEnabled(sourceId: string, enabled: boolean): void {
  state.toggleError = null;
  state.data = state.data.map((s) => (s.id === sourceId ? { ...s, enabled } : s));
}

export function setSource(source: SourceType): void {
  state.data = state.data.map((s) => (s.id === source.id ? source : s));
}

export function resetSourcesStore(): void {
  Object.assign(state, initial());
}
