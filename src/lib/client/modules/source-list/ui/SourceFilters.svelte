<script lang="ts">
  import { onDestroy } from 'svelte';
  import { Input, Select } from 'polymorph-ui-components';
  import { CATEGORIES, HEALTH_OPTIONS, SORT_OPTIONS, pick } from '../helpers';
  import type { SourceFiltersProps } from '../types';

  let { filters, counts, onchange }: SourceFiltersProps = $props();

  let search = $derived(filters.search);
  let searchTimer: ReturnType<typeof setTimeout> | undefined;

  onDestroy(() => clearTimeout(searchTimer));

  function onsearch(value: string): void {
    search = value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => onchange({ search: value }), 250);
  }
</script>

<div class="filters">
  <div class="chips" role="group" aria-label="Category">
    <button
      type="button"
      class="chip"
      aria-pressed={filters.category === null}
      onclick={() => onchange({ category: null })}
    >
      All
      {#if counts}<span class="count">{counts.all}</span>{/if}
    </button>
    {#each CATEGORIES as category (category.id)}
      <button
        type="button"
        class="chip"
        aria-pressed={filters.category === category.id}
        onclick={() => onchange({ category: category.id })}
      >
        {category.label}
        {#if counts}<span class="count">{counts[category.id]}</span>{/if}
      </button>
    {/each}
  </div>

  <div class="controls">
    <Input
      value={search}
      placeholder="Search sources"
      ariaLabel="Search sources"
      classes="search-input"
      oninput={onsearch}
    />
    <Select
      items={HEALTH_OPTIONS}
      value={[filters.health]}
      ariaLabel="Health"
      classes="filter-select"
      onchange={([id]) => onchange({ health: pick(HEALTH_OPTIONS, id, filters.health) })}
    />
    <Select
      items={SORT_OPTIONS}
      value={[filters.sort]}
      ariaLabel="Sort"
      classes="filter-select"
      onchange={([id]) => onchange({ sort: pick(SORT_OPTIONS, id, filters.sort) })}
    />
  </div>
</div>

<style>
  .filters {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-snug) var(--space-lg);
    padding: 0 var(--space-xl) var(--space-lg);
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-tight);
  }

  .controls {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: var(--space-tight);
    height: var(--size-chip);
    padding: 0 var(--space-row);
    border: var(--border-rule);
    border-radius: var(--radius-full);
    background: var(--color-sheet);
    color: var(--color-text);
    font-family: var(--font-body);
    font-size: var(--text-meta);
    cursor: pointer;
  }

  .chip:hover {
    background: var(--color-ground);
  }

  .chip[aria-pressed='true'] {
    border: var(--border-accent);
    background: var(--color-accent-soft);
    color: var(--color-accent);
    font-weight: var(--weight-semibold);
  }

  .count {
    font-weight: var(--weight-medium);
    font-variant-numeric: tabular-nums;
    color: var(--color-faint);
  }

  .chip[aria-pressed='true'] .count {
    color: var(--color-accent);
  }
</style>
