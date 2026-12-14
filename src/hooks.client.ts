import { PUBLIC_API_BASE_URL, PUBLIC_USE_MOCKS } from '$app/env/public';
import type { ClientInit } from '@sveltejs/kit/hooks';

export const init: ClientInit = async () => {
  if (!PUBLIC_USE_MOCKS) {
    return;
  }
  try {
    const { startMocks } = await import('#mocks');
    await startMocks(PUBLIC_API_BASE_URL);
  } catch (error) {
    console.warn('Mock API unavailable, calling the real API', error);
  }
};
