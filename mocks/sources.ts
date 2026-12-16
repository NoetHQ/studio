import { delay, http, HttpResponse } from 'msw';
import type {
  ApiErrorType,
  SourceCategoryType,
  SourceCountsType,
  SourceDetailType,
  SourceHealthType,
  SourceListResponseType,
  SourceType
} from '#generated';

type SourceSeedType = [
  name: string,
  address: string,
  category: SourceCategoryType,
  schedule: string,
  health: SourceHealthType,
  minutesAgo: number
];

const SEEDS: SourceSeedType[] = [
  ['Entrackr', 'entrackr.com/feed', 'rss', 'Hourly', 'healthy', 12],
  ['Noahpinion', 'noahpinion.blog/feed', 'rss', 'Hourly', 'healthy', 2],
  ['nytimes.com', 'nytimes.com', 'website', 'Hourly', 'failing', 18],
  ['Inc42', 'inc42.com/feed', 'rss', 'Hourly', 'healthy', 20],
  ['The Ken', 'info@the-ken.com', 'newsletter', 'On arrival', 'healthy', 60],
  ['Gavin Baker', 'x.com/GavinSBaker', 'x', '3 times a day', 'degraded', 120],
  ['Rest of World', 'hello@restofworld.org', 'newsletter', 'On arrival', 'healthy', 180],
  [
    'The Morning Context',
    'morning@themorningcontext.com',
    'newsletter',
    'On arrival',
    'healthy',
    300
  ],
  ['Asianometry', 'youtube.com/@Asianometry', 'youtube', 'Daily', 'healthy', 360],
  ['Mercatus Center', 'youtube.com/@MercatusCenter', 'youtube', 'Daily', 'failing', 840],
  ['Our World in Data', 'ourworldindata.org', 'website', 'Weekly', 'healthy', 5760],
  ['Stratechery', 'email@stratechery.com', 'newsletter', 'On arrival', 'disabled', 12960],
  ['YourStory', 'yourstory.com/feed', 'rss', 'Hourly', 'healthy', 25],
  ['Mint', 'livemint.com/rss/companies', 'rss', 'Hourly', 'healthy', 31],
  ['The Economic Times Tech', 'economictimes.com/tech/rssfeeds', 'rss', 'Hourly', 'healthy', 34],
  ['Moneycontrol Startups', 'moneycontrol.com/rss/startups', 'rss', 'Hourly', 'healthy', 40],
  ['TechCrunch India', 'techcrunch.com/tag/india/feed', 'rss', 'Hourly', 'healthy', 44],
  ['Business Standard', 'business-standard.com', 'website', 'Hourly', 'healthy', 52],
  ['The Hindu BusinessLine', 'thehindubusinessline.com', 'website', 'Hourly', 'degraded', 66],
  ['MediaNama', 'medianama.com/feed', 'rss', 'Hourly', 'healthy', 70],
  ['The Arc Web', 'thearcweb.com', 'website', '3 times a day', 'healthy', 95],
  ['Finshots', 'daily@finshots.in', 'newsletter', 'On arrival', 'healthy', 410],
  ['Kunal Shah', 'x.com/kunalb11', 'x', '3 times a day', 'healthy', 130],
  ['Nithin Kamath', 'x.com/Nithin0dha', 'x', '3 times a day', 'healthy', 150],
  ['Lenny Rachitsky', 'x.com/lennysan', 'x', '3 times a day', 'healthy', 170],
  ['Benedict Evans', 'list@ben-evans.com', 'newsletter', 'On arrival', 'healthy', 1440],
  ['Platformer', 'casey@platformer.news', 'newsletter', 'On arrival', 'healthy', 720],
  ['Not Boring', 'packy@notboring.co', 'newsletter', 'On arrival', 'healthy', 2880],
  ['Acquired', 'youtube.com/@AcquiredFM', 'youtube', 'Daily', 'healthy', 1500],
  ['Lex Fridman', 'youtube.com/@lexfridman', 'youtube', 'Daily', 'healthy', 1600],
  ['20VC', 'youtube.com/@20VC', 'youtube', 'Daily', 'degraded', 1700],
  ['Bloomberg Technology', 'youtube.com/@BloombergTechnology', 'youtube', 'Daily', 'healthy', 1800],
  ['Ministry of Corporate Affairs', 'mca.gov.in', 'website', 'Daily', 'healthy', 2000],
  ['SEBI press releases', 'sebi.gov.in/sebirss.xml', 'rss', 'Daily', 'healthy', 2100],
  ['RBI notifications', 'rbi.org.in/notifications_rss.xml', 'rss', 'Daily', 'healthy', 2200],
  ['PIB India', 'pib.gov.in', 'website', '3 times a day', 'failing', 2300],
  ['Tracxn blog', 'blog.tracxn.com/feed', 'rss', 'Weekly', 'disabled', 20160],
  ['Rest of World X', 'x.com/restofworld', 'x', '3 times a day', 'disabled', 10080]
];

const HEALTH_ORDER: Record<SourceHealthType, number> = {
  failing: 0,
  degraded: 1,
  healthy: 2,
  disabled: 3
};

const PAGE_SIZE = 12;

const SCANNING = new Set(['Noahpinion']);

const lastHealth = new Map<string, SourceHealthType>();

function toSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

function seedToSource([
  name,
  address,
  category,
  schedule,
  health,
  minutesAgo
]: SourceSeedType): SourceType {
  const id = toSlug(name);
  return {
    id,
    name,
    address,
    description: null,
    category,
    health,
    isScanning: SCANNING.has(name),
    enabled: health !== 'disabled',
    schedule: { id: toSlug(schedule), name: schedule },
    lastScanAt: new Date(Date.now() - minutesAgo * 60_000).toISOString()
  };
}

let sources: SourceType[] = SEEDS.map(seedToSource);

export function mockSourceTotals(): { all: number; failing: number } {
  return { all: sources.length, failing: sources.filter((s) => s.health === 'failing').length };
}

export function resetMockSources(): void {
  sources = SEEDS.map(seedToSource);
  lastHealth.clear();
}

function countSources(matching: number): SourceCountsType {
  const byCategory = (category: SourceCategoryType): number =>
    sources.filter((s) => s.category === category).length;
  const byHealth = (health: SourceHealthType): number =>
    sources.filter((s) => s.health === health).length;
  return {
    all: sources.length,
    rss: byCategory('rss'),
    website: byCategory('website'),
    x: byCategory('x'),
    youtube: byCategory('youtube'),
    newsletter: byCategory('newsletter'),
    podcast: byCategory('podcast'),
    healthy: byHealth('healthy'),
    degraded: byHealth('degraded'),
    failing: byHealth('failing'),
    disabled: byHealth('disabled'),
    matching
  };
}

function compareSources(sort: string): (a: SourceType, b: SourceType) => number {
  if (sort === 'name') {
    return (a, b) => a.name.localeCompare(b.name);
  }
  if (sort === 'health') {
    return (a, b) =>
      HEALTH_ORDER[a.health] - HEALTH_ORDER[b.health] || a.name.localeCompare(b.name);
  }
  return (a, b) => (b.lastScanAt ?? '').localeCompare(a.lastScanAt ?? '');
}

const DESCRIPTIONS: Record<string, string> = {
  entrackr: 'Fast Indian startup news on funding rounds, filings and company financials.',
  noahpinion: 'Economics and technology essays by Noah Smith.',
  'nytimes-com': 'International and business news from The New York Times.',
  inc42: 'Indian startup and tech ecosystem coverage.'
};

const SECTIONS: Record<SourceCategoryType, string> = {
  rss: 'Startups and Tech',
  website: 'Business',
  x: 'Voices',
  youtube: 'Explainers',
  newsletter: 'Analysis',
  podcast: 'Interviews'
};

const SCHEDULE_MINUTES: Record<string, number> = {
  Hourly: 60,
  '3 times a day': 480,
  Daily: 1440,
  Weekly: 10080
};

function toDetail(source: SourceType, index: number): SourceDetailType {
  const every = SCHEDULE_MINUTES[source.schedule?.name ?? ''];
  const nextScanAt =
    every && source.enabled && source.lastScanAt
      ? new Date(
          Math.max(Date.parse(source.lastScanAt) + every * 60_000, Date.now() + 60_000)
        ).toISOString()
      : null;
  return {
    ...source,
    description: DESCRIPTIONS[source.id] ?? null,
    categorySubtype: source.category === 'rss' ? 'full feed' : null,
    sectionName: SECTIONS[source.category],
    nextScanAt,
    addedVia: index % 3 === 2 ? 'manual' : 'csv-import',
    csvRowNumber: index % 3 === 2 ? null : index + 2,
    rankingWeight: { multiplier: 1, weightName: 'normal', publisherName: source.name },
    addedAt: new Date(Date.now() - (index + 3) * 86_400_000).toISOString()
  };
}

function notFound(): Response {
  const body: ApiErrorType = { code: 'not_found', message: 'Source not found', details: null };
  return HttpResponse.json(body, { status: 404 });
}

export const sourceHandlers = (apiBase: string) => [
  http.get(new URL('/sources', apiBase).href, async ({ request }) => {
    await delay(200);
    const query = new URL(request.url).searchParams;
    const category = query.get('category');
    const health = query.get('health') ?? 'all';
    const search = (query.get('search') ?? '').trim().toLowerCase();
    const offset = Number(query.get('cursor') ?? '0');
    const limit = Number(query.get('limit') ?? PAGE_SIZE);

    const matching = sources
      .filter((s) => !category || s.category === category)
      .filter((s) => health === 'all' || s.health === health)
      .filter(
        (s) =>
          !search ||
          s.name.toLowerCase().includes(search) ||
          s.address.toLowerCase().includes(search)
      )
      .sort(compareSources(query.get('sort') ?? 'lastScan'));

    const next = offset + limit;
    const body: SourceListResponseType = {
      items: matching.slice(offset, next),
      counts: countSources(matching.length),
      page: {
        nextCursor: next < matching.length ? String(next) : null,
        hasMore: next < matching.length
      }
    };
    return HttpResponse.json(body);
  }),

  http.patch<{ id: string }>(
    `${new URL('/sources', apiBase).href}/:id/enabled`,
    async ({ params, request }) => {
      await delay(150);
      const body = (await request.json()) as { enabled?: unknown };
      const source = sources.find((s) => s.id === params.id);
      if (!source) {
        return HttpResponse.json(
          { code: 'not_found', message: 'Source not found', details: null },
          { status: 404 }
        );
      }
      if (typeof body.enabled !== 'boolean') {
        return HttpResponse.json(
          { code: 'invalid_request', message: '`enabled` must be true or false', details: null },
          { status: 400 }
        );
      }
      if (!body.enabled && source.health !== 'disabled') {
        lastHealth.set(source.id, source.health);
      }
      const updated: SourceType = {
        ...source,
        enabled: body.enabled,
        health: body.enabled ? (lastHealth.get(source.id) ?? 'healthy') : 'disabled'
      };
      sources = sources.map((s) => (s.id === source.id ? updated : s));
      return HttpResponse.json(updated);
    }
  ),

  http.get<{ id: string }>(`${new URL('/sources', apiBase).href}/:id`, async ({ params }) => {
    await delay(200);
    const index = sources.findIndex((s) => s.id === params.id);
    if (index === -1) {
      return notFound();
    }
    return HttpResponse.json(toDetail(sources[index], index));
  }),

  http.delete<{ id: string }>(`${new URL('/sources', apiBase).href}/:id`, async ({ params }) => {
    await delay(200);
    const source = sources.find((s) => s.id === params.id);
    if (!source) {
      return notFound();
    }
    sources = sources.filter((s) => s.id !== source.id);
    return HttpResponse.json(source);
  })
];
