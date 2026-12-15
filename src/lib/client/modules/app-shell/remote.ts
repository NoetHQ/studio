import { PUBLIC_API_BASE_URL } from '$app/env/public';
import { APICaller, APISuccess } from 'typesafe-api-call';
import { decodeApiErrorType, decodeNavSummaryType } from '#generated';
import { setSummary } from './store.svelte';

export async function fetchNavSummary(): Promise<void> {
  const result = await APICaller.call(
    { url: new URL('/nav-summary', PUBLIC_API_BASE_URL), method: 'GET' },
    decodeNavSummaryType,
    decodeApiErrorType
  );
  if (result instanceof APISuccess) {
    setSummary(result.response);
  }
}
