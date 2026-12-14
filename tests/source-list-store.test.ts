import { beforeEach, describe, expect, it } from 'vitest';
import type { SourceListResponseType, SourceType } from '#generated';
import {
  resetSourcesStore,
  setLoadError,
  setLoading,
  setSourceEnabled,
  setSources,
  setToggleError,
  sourcesStore
} from '../src/lib/client/modules/source-list/store.svelte';
import type { SourceFiltersType } from '../src/lib/client/modules/source-list/types';

const ALL: SourceFiltersType = { category: null, health: 'all', sort: 'lastScan', search: '' };

const source: SourceType = {
  id: 'inc42',
  name: 'Inc42',
  address: 'inc42.com/feed',
  description: null,
  category: 'rss',
  health: 'healthy',
  isScanning: false,
  enabled: true,
  schedule: null,
  lastScanAt: null
};

function response(items: SourceType[], nextCursor: string | null): SourceListResponseType {
  return {
    items,
    counts: {
      all: 30,
      rss: 30,
      website: 0,
      x: 0,
      youtube: 0,
      newsletter: 0,
      podcast: 0,
      healthy: 30,
      degraded: 0,
      failing: 0,
      disabled: 0,
      matching: 30
    },
    page: { nextCursor, hasMore: nextCursor !== null }
  };
}

beforeEach(() => resetSourcesStore());

describe('source-list store', () => {
  it('remembers the request and shows the loader unless quiet', () => {
    setLoading({ filters: ALL, pageIndex: 1 }, true);
    expect(sourcesStore.showLoader).toBe(false);
    expect(sourcesStore.lastRequest?.pageIndex).toBe(1);

    setLoading({ filters: ALL, pageIndex: 0 }, false);
    expect(sourcesStore.showLoader).toBe(true);
  });

  it('keeps the cursor for each page', () => {
    setSources(response([source], '12'), 0);
    setSources(response([source], '24'), 1);
    expect(sourcesStore.cursorFor(2)).toBe('24');

    setSources(response([source], '12'), 0);
    expect(sourcesStore.pageIndex).toBe(0);
    expect(sourcesStore.cursorFor(2)).toBeNull();
  });

  it('keeps load and toggle errors apart', () => {
    setSources(response([source], null), 0);
    setToggleError('Server down');
    expect(sourcesStore.loadError).toBeNull();

    setSourceEnabled('inc42', false);
    expect(sourcesStore.toggleError).toBeNull();
    expect(sourcesStore.data[0]?.enabled).toBe(false);

    setLoadError('Offline');
    expect(sourcesStore.loadError).toBe('Offline');
    expect(sourcesStore.showLoader).toBe(false);
  });
});
