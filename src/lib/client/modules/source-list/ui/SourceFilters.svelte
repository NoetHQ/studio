<script lang="ts">
  import { onDestroy } from 'svelte';
  import { Choicebox, Input, Select } from 'polymorph-ui-components';
  import { CATEGORIES, HEALTH_OPTIONS, SORT_OPTIONS, pick } from '../helpers';
  import type { SourceFiltersProps } from '../types';

  let { filters, counts, onchange }: SourceFiltersProps = $props();

  const CHIPS = [{ id: null, label: 'All' }, ...CATEGORIES];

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
  <div class="chips" role="radiogroup" aria-label="Category">
    {#each CHIPS as chip (chip.id ?? 'all')}
      {@const selected = filters.category === chip.id}
      <Choicebox
        mode="radio"
        showIndicator={false}
        {selected}
        classes="chip"
        onclick={() => onchange({ category: chip.id })}
      >
        <span class="chip-text" class:selected>
          {chip.label}
          {#if counts}<span class="count">{counts[chip.id ?? 'all']}</span>{/if}
        </span>
      </Choicebox>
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

  .chip-text {
    display: inline-flex;
    align-items: center;
    gap: var(--space-tight);
    height: var(--size-chip-inner);
    color: var(--color-text);
    font-size: var(--text-meta);
    white-space: nowrap;
  }

  .chip-text.selected {
    color: var(--color-accent);
    font-weight: var(--weight-semibold);
  }

  .count {
    font-weight: var(--weight-medium);
    font-variant-numeric: tabular-nums;
    color: var(--color-faint);
  }

  .selected .count {
    color: var(--color-accent);
  }
</style>
