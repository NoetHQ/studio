import { setupServer } from 'msw/node';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { PUBLIC_API_BASE_URL } from '$app/env/public';
import { createHandlers } from '../mocks/handlers';
import { formatCount } from '../src/lib/client/modules/app-shell/helpers';
import { fetchNavSummary } from '../src/lib/client/modules/app-shell/remote';
import { shellStore } from '../src/lib/client/modules/app-shell/store.svelte';

const server = setupServer(...createHandlers(PUBLIC_API_BASE_URL));

beforeAll(() => server.listen({ onUnhandledFrame: 'error' }));
afterAll(() => server.close());

describe('app-shell', () => {
  it('loads the nav summary', async () => {
    await fetchNavSummary();

    expect(shellStore.summary?.sources).toBe(38);
    expect(shellStore.summary?.failingScans).toBe(3);
    expect(shellStore.summary?.edition?.number).toBe(14);
  });

  it('shortens large counts like the wireframe', () => {
    expect(formatCount(38)).toBe('38');
    expect(formatCount(4812)).toBe('4.8k');
    expect(formatCount(2000)).toBe('2k');
  });
});
