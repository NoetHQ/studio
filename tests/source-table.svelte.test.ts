import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-svelte';
import type { SourceType } from '#generated';
import '../src/app.css';
import SourceTable from '../src/lib/client/modules/source-list/ui/SourceTable.svelte';

const minutesAgo = (minutes: number): string =>
  new Date(Date.now() - minutes * 60_000).toISOString();

const sources: SourceType[] = [
  {
    id: 'entrackr',
    name: 'Entrackr',
    address: 'entrackr.com/feed',
    description: null,
    category: 'rss',
    health: 'healthy',
    isScanning: false,
    enabled: true,
    schedule: { id: 'hourly', name: 'Hourly' },
    lastScanAt: minutesAgo(12)
  },
  {
    id: 'stratechery',
    name: 'Stratechery',
    address: 'email@stratechery.com',
    description: null,
    category: 'newsletter',
    health: 'disabled',
    isScanning: false,
    enabled: false,
    schedule: { id: 'on-arrival', name: 'On arrival' },
    lastScanAt: minutesAgo(3 * 24 * 60)
  }
];

function props(overrides: Record<string, unknown> = {}) {
  return {
    sources,
    isLoaded: true,
    isLoading: false,
    isFiltered: false,
    onopen: vi.fn(),
    ontoggle: vi.fn(),
    onclear: vi.fn(),
    ...overrides
  };
}

describe('SourceTable', () => {
  it('shows health and last scan per source', async () => {
    const screen = await render(SourceTable, props());

    await expect.element(screen.getByText('12 min ago')).toBeInTheDocument();
    await expect.element(screen.getByText('3 days ago')).toBeInTheDocument();
    await expect.element(screen.getByText('On arrival')).toBeInTheDocument();
  });

  it('opens a source and toggles it', async () => {
    const onopen = vi.fn();
    const ontoggle = vi.fn();
    const screen = await render(SourceTable, props({ onopen, ontoggle }));

    await screen.getByRole('button', { name: /^Entrackr/ }).click();
    (
      screen.getByRole('checkbox', { name: 'Enable Entrackr' }).element() as HTMLInputElement
    ).click();

    expect(onopen).toHaveBeenCalledWith('entrackr');
    expect(ontoggle).toHaveBeenCalledWith('entrackr', false);
  });

  it('offers to clear filters when nothing matches', async () => {
    const onclear = vi.fn();
    const screen = await render(SourceTable, props({ sources: [], isFiltered: true, onclear }));

    await screen.getByRole('button', { name: 'Clear filters' }).click();

    expect(onclear).toHaveBeenCalled();
  });
});
