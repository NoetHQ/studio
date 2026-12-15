import { beforeEach, describe, expect, it } from 'vitest';
import type { SourceDetailType } from '#generated';
import {
  resetSourceDetailStore,
  setEnabled,
  setLoading,
  setSource,
  setSourceStatus,
  sourceDetailStore
} from '../src/lib/client/modules/source-detail/store.svelte';

const source: SourceDetailType = {
  id: 'inc42',
  name: 'Inc42',
  address: 'inc42.com/feed',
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
  csvRowNumber: 5,
  rankingWeight: { multiplier: 1, weightName: 'normal', publisherName: 'Inc42' },
  addedAt: '2026-12-01T10:00:00Z'
};

beforeEach(() => resetSourceDetailStore());

describe('source-detail store', () => {
  it('clears the previous source while loading another', () => {
    setSource(source);
    setLoading();

    expect(sourceDetailStore.data).toBeNull();
    expect(sourceDetailStore.loadError).toBeNull();
  });

  it('applies status from the API only to the same source', () => {
    setSource(source);
    setEnabled(false);
    setSourceStatus({ ...source, id: 'other', enabled: true, health: 'failing' });
    expect(sourceDetailStore.data?.enabled).toBe(false);

    setSourceStatus({ ...source, enabled: false, health: 'disabled' });
    expect(sourceDetailStore.data?.health).toBe('disabled');
  });
});
