import { setupWorker } from 'msw/browser';
import { createHandlers } from './handlers';

export async function startMocks(apiBase: string): Promise<void> {
  await setupWorker(...createHandlers(apiBase)).start({
    onUnhandledFrame: 'bypass',
    quiet: true
  });
}
