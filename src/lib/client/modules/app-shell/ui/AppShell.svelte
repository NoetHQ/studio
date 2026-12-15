<script lang="ts">
  import Sidebar from './Sidebar.svelte';
  import type { AppShellProps } from '../types';

  let { children }: AppShellProps = $props();
</script>

<div class="app-shell">
  <div class="side">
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

  .sheet {
    position: relative;
    flex-grow: 1;
    min-width: 0;
    margin: var(--space-sm) var(--space-sm) var(--space-sm) 0;
    overflow-y: auto;
    box-sizing: border-box;
    background: var(--color-sheet);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-raised);
  }
</style>
