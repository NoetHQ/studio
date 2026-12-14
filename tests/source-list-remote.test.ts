import { delay, http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { PUBLIC_API_BASE_URL } from '$app/env/public';
import { createHandlers } from '../mocks/handlers';
import { resetMockSources } from '../mocks/sources';
import {
  fetchSources,
  refetchSources,
  toggleSource
} from '../src/lib/client/modules/source-list/remote';
import {
  resetSourcesStore,
  sourcesStore
} from '../src/lib/client/modules/source-list/store.svelte';
import type { SourceFiltersType } from '../src/lib/client/modules/source-list/types';

const server = setupServer(...createHandlers(PUBLIC_API_BASE_URL));

const ALL: SourceFiltersType = { category: null, health: 'all', sort: 'lastScan', search: '' };

beforeAll(() => server.listen({ onUnhandledFrame: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
beforeEach(() => {
  resetMockSources();
  resetSourcesStore();
});

describe('source-list remote', () => {
  it('loads the first page with counts', async () => {
    await fetchSources(ALL, 0);

    expect(sourcesStore.isLoaded).toBe(true);
    expect(sourcesStore.data).toHaveLength(12);
    expect(sourcesStore.counts?.all).toBe(38);
    expect(sourcesStore.counts?.matching).toBe(38);
    expect(sourcesStore.hasMore).toBe(true);
  });

  it('pages forward with the cursor from the previous page', async () => {
    await fetchSources(ALL, 0);
    const firstIds = sourcesStore.data.map((s) => s.id);
    await fetchSources(ALL, 1);

    expect(sourcesStore.pageIndex).toBe(1);
    expect(sourcesStore.data.map((s) => s.id)).not.toEqual(firstIds);
  });

  it('sends category, health and search', async () => {
    await fetchSources({ category: 'rss', health: 'all', sort: 'name', search: 'mint' }, 0);

    expect(sourcesStore.data.map((s) => s.name)).toEqual(['Mint']);
    expect(sourcesStore.counts?.matching).toBe(1);
  });

  it('disables a source and refreshes counts', async () => {
    await fetchSources(ALL, 0);
    const before = sourcesStore.counts?.disabled ?? 0;

    await toggleSource('entrackr', false);

    const entrackr = sourcesStore.data.find((s) => s.id === 'entrackr');
    expect(entrackr?.enabled).toBe(false);
    expect(entrackr?.health).toBe('disabled');
    expect(sourcesStore.counts?.disabled).toBe(before + 1);
  });

  it('reverts the toggle when the API fails', async () => {
    await fetchSources(ALL, 0);
    server.use(
      http.patch(`${PUBLIC_API_BASE_URL}/sources/:id/enabled`, () =>
        HttpResponse.json({ code: 'boom', message: 'Server down', details: null }, { status: 500 })
      )
    );

    await toggleSource('entrackr', false);

    expect(sourcesStore.data.find((s) => s.id === 'entrackr')?.enabled).toBe(true);
    expect(sourcesStore.toggleError).toBe('Server down');
    expect(sourcesStore.loadError).toBeNull();
  });

  it('keeps the API error message when loading fails', async () => {
    server.use(
      http.get(`${PUBLIC_API_BASE_URL}/sources`, () =>
        HttpResponse.json({ code: 'boom', message: 'Server down', details: null }, { status: 500 })
      )
    );

    await fetchSources(ALL, 0);

    expect(sourcesStore.loadError).toBe('Server down');
    expect(sourcesStore.showLoader).toBe(false);
  });

  it('ends on the last click when a source is toggled quickly', async () => {
    await fetchSources(ALL, 0);

    await Promise.all([toggleSource('entrackr', false), toggleSource('entrackr', true)]);

    const entrackr = sourcesStore.data.find((s) => s.id === 'entrackr');
    expect(entrackr?.enabled).toBe(true);
    expect(entrackr?.health).toBe('healthy');
  });

  it('ignores a slower, older list response', async () => {
    server.use(
      http.get(`${PUBLIC_API_BASE_URL}/sources`, async ({ request }) => {
        if (new URL(request.url).searchParams.get('category') === 'rss') {
          await delay(300);
        }
      })
    );

    const older = fetchSources({ ...ALL, category: 'rss' }, 0);
    await fetchSources({ ...ALL, category: 'youtube' }, 0);
    await older;

    expect(sourcesStore.data.every((s) => s.category === 'youtube')).toBe(true);
  });

  it('retries the page that failed, not the one on screen', async () => {
    await fetchSources(ALL, 0);
    server.use(
      http.get(`${PUBLIC_API_BASE_URL}/sources`, () =>
        HttpResponse.json({ code: 'boom', message: 'Server down', details: null }, { status: 500 })
      )
    );
    await fetchSources(ALL, 1);
    expect(sourcesStore.pageIndex).toBe(0);

    server.resetHandlers();
    await refetchSources();

    expect(sourcesStore.pageIndex).toBe(1);
    expect(sourcesStore.loadError).toBeNull();
  });

  it('steps back a page when the current one comes back empty', async () => {
    await fetchSources(ALL, 0);
    server.use(
      http.get(`${PUBLIC_API_BASE_URL}/sources`, ({ request }) =>
        new URL(request.url).searchParams.get('cursor')
          ? HttpResponse.json({
              items: [],
              counts: sourcesStore.counts,
              page: { nextCursor: null, hasMore: false }
            })
          : undefined
      )
    );

    await fetchSources(ALL, 1);

    expect(sourcesStore.pageIndex).toBe(0);
    expect(sourcesStore.data.length).toBeGreaterThan(0);
  });

  it('refreshes with the latest filters after a toggle', async () => {
    await fetchSources(ALL, 0);
    const toggle = toggleSource('entrackr', false);
    await fetchSources({ ...ALL, category: 'youtube' }, 0);
    await toggle;

    expect(sourcesStore.data.every((s) => s.category === 'youtube')).toBe(true);
  });
});
