import { describe, expect, it } from 'vitest';
import type { RequestEvent } from './$types';
import { GET } from './+server';

describe('GET /api/health', () => {
	it('reports the app as healthy', async () => {
		const response = await GET({} as RequestEvent);
		expect(await response.json()).toEqual({ status: 'ok', app: 'Studio' });
	});
});
