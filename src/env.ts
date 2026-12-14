import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
  PUBLIC_API_BASE_URL: {
    public: true,
    static: true,
    description: 'Backend base URL'
  },
  PUBLIC_USE_MOCKS: {
    public: true,
    static: true,
    description: 'Answer API calls from MSW mocks in the browser',
    schema: (value) => value === 'true'
  }
});
