<script lang="ts">
  import { afterNavigate } from '$app/navigation';
  import Sidebar from './Sidebar.svelte';
  import { fetchNavSummary } from '../remote';
  import { shellStore } from '../store.svelte';
  import type { AppShellProps } from '../types';

  let { children }: AppShellProps = $props();

  afterNavigate(() => {
    void fetchNavSummary();
  });
</script>

<div class="app-shell">
  <div class="side" class:collapsed={shellStore.isCollapsed}>
    <Sidebar />
  </div>
  <main class="sheet">
    {@render children()}
  </main>
</div>

<style>
  .app-shell {
    display: flex;
    height: 100dvh;
  }

  .side {
    flex: 0 0 var(--size-sidebar);
    overflow-y: auto;
  }

  .collapsed {
    flex-basis: var(--size-rail);
  }

  .sheet {
    position: relative;
    flex-grow: 1;
    min-width: 0;
    margin: var(--space-sm) 0;
    overflow-y: auto;
    background: var(--color-sheet);
    border-radius: var(--radius-lg) 0 0 var(--radius-lg);
    box-shadow: var(--shadow-sheet);
  }
</style>
