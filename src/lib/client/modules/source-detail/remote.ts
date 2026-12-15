import { PUBLIC_API_BASE_URL } from '$app/env/public';
import { APICaller, APISuccess } from 'typesafe-api-call';
import {
  decodeApiErrorType,
  decodeSourceDetailType,
  decodeSourceType,
  type SetSourceEnabledRequestType
} from '#generated';
import {
  setEnabled,
  setLoadError,
  setLoading,
  setRemoving,
  setSource,
  setSourceStatus,
  setToggleError,
  sourceDetailStore
} from './store.svelte';

let latestRequest = 0;
let toggleQueue: Promise<void> = Promise.resolve();

function sourceUrl(sourceId: string, path = ''): URL {
  return new URL(`/sources/${encodeURIComponent(sourceId)}${path}`, PUBLIC_API_BASE_URL);
}

export async function fetchSource(sourceId: string): Promise<void> {
  const requestId = ++latestRequest;
  setLoading();
  const result = await APICaller.call(
    { url: sourceUrl(sourceId), method: 'GET' },
    decodeSourceDetailType,
    decodeApiErrorType
  );
  if (requestId !== latestRequest) {
    return;
  }
  if (result instanceof APISuccess) {
    setSource(result.response);
  } else {
    setLoadError(result.response?.message ?? result.errorMessage);
  }
}

export function toggleSource(sourceId: string, enabled: boolean): Promise<void> {
  setEnabled(enabled);
  toggleQueue = toggleQueue.then(() => saveEnabled(sourceId, enabled));
  return toggleQueue;
}

async function saveEnabled(sourceId: string, enabled: boolean): Promise<void> {
  const body: SetSourceEnabledRequestType = { enabled };
  const result = await APICaller.call(
    {
      url: sourceUrl(sourceId, '/enabled'),
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body)
    },
    decodeSourceType,
    decodeApiErrorType
  );
  if (sourceDetailStore.data?.enabled !== enabled) {
    return;
  }
  if (result instanceof APISuccess) {
    setSourceStatus(result.response);
  } else {
    setEnabled(!enabled);
    setToggleError(result.response?.message ?? result.errorMessage);
  }
}

export async function removeSource(sourceId: string): Promise<boolean> {
  setRemoving(true);
  const result = await APICaller.call(
    { url: sourceUrl(sourceId), method: 'DELETE' },
    decodeSourceType,
    decodeApiErrorType
  );
  if (result instanceof APISuccess) {
    setRemoving(false);
    return true;
  }
  setRemoving(false, result.response?.message ?? result.errorMessage);
  return false;
}
