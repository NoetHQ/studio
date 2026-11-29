<script lang="ts">
  import '../app.css';
  import { page } from '$app/state';
  import favicon from '#assets/favicon.svg';
  import { AppShell } from '#modules/app-shell';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();

  let withShell = $derived(!page.route.id?.startsWith('/(auth)'));
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

{#if withShell}
  <AppShell>
    {@render children()}
  </AppShell>
{:else}
  {@render children()}
{/if}
