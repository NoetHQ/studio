import { shellHandlers } from './shell';
import { sourceHandlers } from './sources';

export const createHandlers = (apiBase: string) => [
  ...shellHandlers(apiBase),
  ...sourceHandlers(apiBase)
];
