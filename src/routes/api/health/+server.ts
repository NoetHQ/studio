import { json } from '@sveltejs/kit';
import { APP_NAME } from '#lib/shared/constants/index.js';
import type { HealthResponseType } from '#lib/shared/types/index.js';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = () => {
	const body: HealthResponseType = { status: 'ok', app: APP_NAME };
	return json(body);
};
