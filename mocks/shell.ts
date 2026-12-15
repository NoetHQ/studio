import { http, HttpResponse } from 'msw';
import type { NavSummaryType } from '#generated';
import { mockSourceTotals } from './sources';

export const shellHandlers = (apiBase: string) => [
  http.get(new URL('/nav-summary', apiBase).href, () => {
    const totals = mockSourceTotals();
    const body: NavSummaryType = {
      sources: totals.all,
      failingScans: totals.failing,
      items: 4812,
      stories: 38,
      edition: { id: 'edition-14', number: 14, approvedPages: 2, totalPages: 8 },
      user: { name: 'Sinsa' }
    };
    return HttpResponse.json(body);
  })
];
