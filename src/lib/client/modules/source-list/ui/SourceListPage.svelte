<script lang="ts">
  import { afterNavigate, goto } from '$app/navigation';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import { Banner, Button } from 'polymorph-ui-components';
  import { PAGE_SIZE, filtersQuery, isFiltered, readFilters, readTab, tabQuery } from '../helpers';
  import { fetchSources, refetchSources, toggleSource } from '../remote';
  import { setToggleError, sourcesStore } from '../store.svelte';
  import type { SourceFiltersType, SourceListPageProps, SourcesTabType } from '../types';
  import SourceFilters from './SourceFilters.svelte';
  import SourceHealthSummary from './SourceHealthSummary.svelte';
  import SourcesEmpty from './SourcesEmpty.svelte';
  import SourcesHeader from './SourcesHeader.svelte';
  import SourceTable from './SourceTable.svelte';

  let { onadd, onimport, onopen, onscans, devices }: SourceListPageProps = $props();

  let filters = $derived(readFilters(page.url.searchParams));
  let tab = $derived(readTab(page.url.searchParams));
  let counts = $derived(sourcesStore.counts);
  let firstShown = $derived(sourcesStore.pageIndex * PAGE_SIZE + 1);
  let lastShown = $derived(sourcesStore.pageIndex * PAGE_SIZE + sourcesStore.data.length);

  afterNavigate(() => {
    void fetchSources(filters, 0);
  });

  function navigate(query: string): void {
    const target = query ? resolve(`/(curator)/sources?${query}`) : resolve('/(curator)/sources');
    void goto(target, { replace: true, reset: false });
  }

  function showTab(next: SourcesTabType): void {
    navigate(tabQuery(page.url.search, next));
  }

  function updateFilters(change: Partial<SourceFiltersType>): void {
    navigate(filtersQuery(page.url.search, { ...filters, ...change }));
  }

  function clearFilters(): void {
    updateFilters({ category: null, health: 'all', search: '' });
  }
</script>

<svelte:head>
  <title>Sources · Studio</title>
</svelte:head>

{#if sourcesStore.isLoaded && counts?.all === 0}
  <SourcesEmpty {onadd} {onimport} />
{:else}
  <section class="sources">
    <SourcesHeader onadd={() => onadd(filters.category)} {onimport}>
      {#snippet summary()}
        {#if counts}
          <SourceHealthSummary {counts} {onscans} />
        {/if}
      {/snippet}
    </SourcesHeader>

    <div class="tabs">
      <nav aria-label="Sources sections">
        {#if tab === 'sources'}
          <span class="tab-current" aria-current="page">
            Sources
            {#if counts}<span class="count">{counts.all}</span>{/if}
          </span>
          <Button text="Collection devices" classes="tab" onclick={() => showTab('devices')} />
        {:else}
          <Button classes="tab" onclick={() => showTab('sources')}>
            Sources
            {#if counts}<span class="count">{counts.all}</span>{/if}
          </Button>
          <span class="tab-current" aria-current="page">Collection devices</span>
        {/if}
      </nav>
    </div>

    {#if tab === 'devices'}
      <div class="body">
        {#if devices}{@render devices()}{/if}
      </div>
    {:else}
      <SourceFilters {filters} {counts} onchange={updateFilters} />

      {#if sourcesStore.loadError}
        <div role="alert">
          <Banner text="Couldn't load sources: {sourcesStore.loadError}" classes="banner-error">
            {#snippet rightContent()}
              <Button
                text="Try again"
                classes="button-secondary"
                onclick={() => void refetchSources()}
              />
            {/snippet}
          </Banner>
        </div>
      {/if}
      {#if sourcesStore.toggleError}
        <div role="alert">
          <Banner
            text="Couldn't change the source: {sourcesStore.toggleError}"
            classes="banner-error"
            dismissible
            ondismiss={() => setToggleError(null)}
          />
        </div>
      {/if}

      <div class="body">
        <SourceTable
          sources={sourcesStore.data}
          isLoaded={sourcesStore.isLoaded}
          isLoading={sourcesStore.showLoader}
          isFiltered={isFiltered(filters)}
          {onopen}
          ontoggle={(sourceId: string, enabled: boolean) => void toggleSource(sourceId, enabled)}
          onclear={clearFilters}
        />
      </div>

      {#if sourcesStore.data.length > 0 && counts}
        <footer class="pager">
          <span>Showing {firstShown} to {lastShown} of {counts.matching} sources</span>
          <div class="pager-actions">
            <Button
              text="Previous"
              classes="button-small"
              disabled={sourcesStore.pageIndex === 0 || sourcesStore.showLoader}
              onclick={() => void fetchSources(filters, sourcesStore.pageIndex - 1)}
            />
            <Button
              text="Next"
              classes="button-small"
              disabled={!sourcesStore.hasMore || sourcesStore.showLoader}
              onclick={() => void fetchSources(filters, sourcesStore.pageIndex + 1)}
            />
          </div>
        </footer>
      {/if}
    {/if}
  </section>
{/if}

<style>
  .sources {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-width: 0;
  }

  .tabs {
    height: var(--size-tabs);
    margin-bottom: var(--space-comfy);
    padding: 0 var(--space-xl);
    border-bottom: var(--border-rule-soft);
  }

  .tabs nav {
    display: flex;
    align-items: stretch;
    gap: var(--space-xl);
    height: 100%;
  }

  .tab-current {
    display: inline-flex;
    align-items: center;
    gap: var(--space-tight);
    box-shadow: var(--shadow-tab);
    color: var(--color-ink);
    font-size: var(--text-control);
    font-weight: var(--weight-semibold);
    white-space: nowrap;
  }

  .count {
    margin-left: var(--space-tight);
    color: var(--color-faint);
    font-weight: var(--weight-regular);
    font-variant-numeric: tabular-nums;
  }

  .tab-current .count {
    margin-left: 0;
  }

  .body {
    flex-grow: 1;
    min-height: 0;
    overflow-y: auto;
  }

  .pager {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--space-comfy) var(--space-xl);
    border-top: var(--border-rule-soft);
    color: var(--color-muted);
    font-size: var(--text-ui);
  }

  .pager-actions {
    display: flex;
    gap: var(--space-sm);
  }
</style>
