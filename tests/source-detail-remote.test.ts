import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { PUBLIC_API_BASE_URL } from '$app/env/public';
import { createHandlers } from '../mocks/handlers';
import { resetMockSources } from '../mocks/sources';
import {
  fetchSource,
  removeSource,
  toggleSource
} from '../src/lib/client/modules/source-detail/remote';
import {
  resetSourceDetailStore,
  sourceDetailStore
} from '../src/lib/client/modules/source-detail/store.svelte';

const server = setupServer(...createHandlers(PUBLIC_API_BASE_URL));

beforeAll(() => server.listen({ onUnhandledFrame: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
beforeEach(() => {
  resetMockSources();
  resetSourceDetailStore();
});

describe('source-detail remote', () => {
  it('loads a source with its configuration', async () => {
    await fetchSource('entrackr');

    expect(sourceDetailStore.data?.name).toBe('Entrackr');
    expect(sourceDetailStore.data?.categorySubtype).toBe('full feed');
    expect(sourceDetailStore.data?.rankingWeight.publisherName).toBe('Entrackr');
  });

  it('keeps the API message for a missing source', async () => {
    await fetchSource('nope');

    expect(sourceDetailStore.data).toBeNull();
    expect(sourceDetailStore.loadError).toBe('Source not found');
  });

  it('disables a source and takes the health from the API', async () => {
    await fetchSource('entrackr');

    await toggleSource('entrackr', false);

    expect(sourceDetailStore.data?.enabled).toBe(false);
    expect(sourceDetailStore.data?.health).toBe('disabled');
  });

  it('ends on the last click when toggled quickly', async () => {
    await fetchSource('entrackr');

    await Promise.all([toggleSource('entrackr', false), toggleSource('entrackr', true)]);

    expect(sourceDetailStore.data?.enabled).toBe(true);
    expect(sourceDetailStore.data?.health).toBe('healthy');
  });

  it('reverts the toggle when the API fails', async () => {
    await fetchSource('entrackr');
    server.use(
      http.patch(`${PUBLIC_API_BASE_URL}/sources/:id/enabled`, () =>
        HttpResponse.json({ code: 'boom', message: 'Server down', details: null }, { status: 500 })
      )
    );

    await toggleSource('entrackr', false);

    expect(sourceDetailStore.data?.enabled).toBe(true);
    expect(sourceDetailStore.toggleError).toBe('Server down');
  });

  it('removes a source', async () => {
    await fetchSource('inc42');

    expect(await removeSource('inc42')).toBe(true);
    expect(sourceDetailStore.isRemoving).toBe(false);

    await fetchSource('inc42');
    expect(sourceDetailStore.loadError).toBe('Source not found');
  });

  it('reports a failed remove', async () => {
    server.use(
      http.delete(`${PUBLIC_API_BASE_URL}/sources/:id`, () =>
        HttpResponse.json(
          { code: 'locked', message: 'Source is in use', details: null },
          { status: 409 }
        )
      )
    );

    expect(await removeSource('inc42')).toBe(false);
    expect(sourceDetailStore.removeError).toBe('Source is in use');
  });
});
