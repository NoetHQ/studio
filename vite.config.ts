import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';

type AssetUrlType = '' | `http://${string}` | `https://${string}`;

export default defineConfig({
  plugins: [
    sveltekit({
      compilerOptions: {
        runes: ({ filename }) =>
          filename.split(/[/\\]/).includes('node_modules') ? undefined : true
      },

      adapter: adapter({ fallback: 'index.html' }),

      // Set by scripts/deploy.ts: assets load from the versioned S3 folder.
      paths: { assets: (process.env.ASSET_URL ?? '') as AssetUrlType }
    })
  ],
  test: {
    expect: { requireAssertions: true },
    passWithNoTests: true,
    projects: [
      {
        extends: './vite.config.ts',
        test: {
          name: 'client',
          browser: {
            enabled: true,
            provider: playwright(),
            instances: [{ browser: 'chromium', headless: true }]
          },
          include: ['tests/**/*.svelte.{test,spec}.{js,ts}']
        }
      },

      {
        extends: './vite.config.ts',
        test: {
          name: 'unit',
          environment: 'node',
          include: ['tests/**/*.{test,spec}.{js,ts}'],
          exclude: ['tests/**/*.svelte.{test,spec}.{js,ts}']
        }
      }
    ]
  }
});
