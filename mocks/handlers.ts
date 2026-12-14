import { sourceHandlers } from './sources';

export const createHandlers = (apiBase: string) => [...sourceHandlers(apiBase)];
