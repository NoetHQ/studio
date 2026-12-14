import { PUBLIC_API_BASE_URL } from '$app/env/public';
import { APICaller, APISuccess } from 'typesafe-api-call';
import {
  decodeApiErrorType,
  decodeSourceListResponseType,
  decodeSourceType,
  type SetSourceEnabledRequestType
} from '#generated';
import { PAGE_SIZE } from './helpers';
import {
  setLoadError,
  setLoading,
  setSource,
  setSourceEnabled,
  setSources,
  setToggleError,
  sourcesStore
} from './store.svelte';
import type { SourceFiltersType } from './types';

let latestListRequest = 0;
const toggleQueues = new Map<string, Promise<void>>();

function apiUrl(path: string): URL {
  return new URL(path, PUBLIC_API_BASE_URL);
}

export async function fetchSources(
  filters: SourceFiltersType,
  pageIndex: number,
  { quiet = false }: { quiet?: boolean } = {}
): Promise<void> {
  const url = apiUrl('/sources');
  url.searchParams.set('health', filters.health);
  url.searchParams.set('sort', filters.sort);
  url.searchParams.set('limit', String(PAGE_SIZE));
  if (filters.category) {
    url.searchParams.set('category', filters.category);
  }
  if (filters.search.trim()) {
    url.searchParams.set('search', filters.search.trim());
  }
  const cursor = sourcesStore.cursorFor(pageIndex);
  if (cursor) {
    url.searchParams.set('cursor', cursor);
  }

  const requestId = ++latestListRequest;
  setLoading({ filters, pageIndex }, quiet);
  const result = await APICaller.call(
    { url, method: 'GET' },
    decodeSourceListResponseType,
    decodeApiErrorType
  );
  if (requestId !== latestListRequest) {
    return;
  }
  if (!(result instanceof APISuccess)) {
    setLoadError(result.response?.message ?? result.errorMessage);
    return;
  }
  if (result.response.items.length === 0 && pageIndex > 0) {
    await fetchSources(filters, pageIndex - 1, { quiet });
    return;
  }
  setSources(result.response, pageIndex);
}

export async function refetchSources({ quiet = false }: { quiet?: boolean } = {}): Promise<void> {
  const request = sourcesStore.lastRequest;
  if (request) {
    await fetchSources(request.filters, request.pageIndex, { quiet });
  }
}

export function toggleSource(sourceId: string, enabled: boolean): Promise<void> {
  setSourceEnabled(sourceId, enabled);
  const previous = toggleQueues.get(sourceId) ?? Promise.resolve();
  const next = previous.then(() => saveEnabled(sourceId, enabled));
  toggleQueues.set(sourceId, next);
  return next;
}

async function saveEnabled(sourceId: string, enabled: boolean): Promise<void> {
  const body: SetSourceEnabledRequestType = { enabled };
  const result = await APICaller.call(
    {
      url: apiUrl(`/sources/${encodeURIComponent(sourceId)}/enabled`),
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body)
    },
    decodeSourceType,
    decodeApiErrorType
  );
  const shown = sourcesStore.data.find((s) => s.id === sourceId)?.enabled;
  if (shown !== enabled) {
    return;
  }
  if (!(result instanceof APISuccess)) {
    setSourceEnabled(sourceId, !enabled);
    setToggleError(result.response?.message ?? result.errorMessage);
    return;
  }
  setSource(result.response);
  await refetchSources({ quiet: true });
}
