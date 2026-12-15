import type { SourceCategoryType, SourceDetailType } from '#generated';

const CATEGORY_LABELS: Record<SourceCategoryType, string> = {
  rss: 'RSS',
  website: 'Website',
  x: 'X',
  youtube: 'YouTube',
  newsletter: 'Newsletter',
  podcast: 'Podcast'
};

const ADDRESS_LABELS: Record<SourceCategoryType, string> = {
  rss: 'Feed URL',
  website: 'Website',
  x: 'Account',
  youtube: 'Channel',
  newsletter: 'Inbox',
  podcast: 'Feed URL'
};

export function categoryText(source: SourceDetailType): string {
  const label = CATEGORY_LABELS[source.category];
  return source.categorySubtype ? `${label}, ${source.categorySubtype}` : label;
}

export function addressLabel(category: SourceCategoryType): string {
  return ADDRESS_LABELS[category];
}

export function addedViaText(source: SourceDetailType): string {
  if (source.addedVia === 'manual') {
    return 'Added by hand';
  }
  return source.csvRowNumber
    ? `Imported from CSV, row ${source.csvRowNumber}`
    : 'Imported from CSV';
}

export function rankingWeightText(source: SourceDetailType): string {
  const { multiplier, weightName, publisherName } = source.rankingWeight;
  return `${multiplier}x, ${weightName}. Set on the ${publisherName} publisher.`;
}

export function nextScanText(iso: string | null, now: number): string {
  if (!iso) {
    return 'Not scheduled';
  }
  const minutes = Math.ceil((Date.parse(iso) - now) / 60_000);
  if (minutes < 1) {
    return 'Due now';
  }
  if (minutes < 60) {
    return `In ${minutes} min`;
  }
  const hours = Math.round(minutes / 60);
  if (hours < 24) {
    return `In ${hours} h`;
  }
  const days = Math.round(hours / 24);
  return days === 1 ? 'In 1 day' : `In ${days} days`;
}
