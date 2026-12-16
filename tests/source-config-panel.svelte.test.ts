import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-svelte';
import '../src/app.css';
import type { SourceDetailType } from '#generated';
import RemoveSourcePanel from '../src/lib/client/modules/source-detail/ui/RemoveSourcePanel.svelte';
import SourceConfigPanel from '../src/lib/client/modules/source-detail/ui/SourceConfigPanel.svelte';

const source: SourceDetailType = {
  id: 'entrackr',
  name: 'Entrackr',
  address: 'entrackr.com/feed',
  description: null,
  category: 'rss',
  categorySubtype: 'full feed',
  sectionName: 'Startups and Tech',
  health: 'healthy',
  isScanning: false,
  enabled: true,
  schedule: { id: 'hourly', name: 'Hourly' },
  lastScanAt: null,
  nextScanAt: null,
  addedVia: 'csv-import',
  csvRowNumber: 3,
  rankingWeight: { multiplier: 1, weightName: 'normal', publisherName: 'Entrackr' },
  addedAt: '2026-12-01T10:00:00Z'
};

describe('SourceConfigPanel', () => {
  it('shows the configuration and toggles the source', async () => {
    const ontoggle = vi.fn();
    const screen = await render(SourceConfigPanel, {
      source,
      onedit: vi.fn(),
      onranking: vi.fn(),
      ontoggle
    });

    await expect.element(screen.getByText('RSS, full feed')).toBeInTheDocument();
    await expect.element(screen.getByText('Imported from CSV, row 3')).toBeInTheDocument();
    await expect
      .element(screen.getByText('1x, normal. Set on the Entrackr publisher.'))
      .toBeInTheDocument();

    (
      screen.getByRole('checkbox', { name: 'Source enabled' }).element() as HTMLInputElement
    ).click();
    expect(ontoggle).toHaveBeenCalledWith(false);
  });
});

describe('RemoveSourcePanel', () => {
  it('asks before removing', async () => {
    const onremove = vi.fn();
    const screen = await render(RemoveSourcePanel, {
      name: 'Entrackr',
      isRemoving: false,
      onremove
    });

    await screen.getByRole('button', { name: 'Remove source' }).click();
    expect(onremove).not.toHaveBeenCalled();

    await screen.getByRole('button', { name: 'Remove Entrackr' }).click();
    expect(onremove).toHaveBeenCalled();
  });
});
