<script lang="ts">
  import { onDestroy } from 'svelte';
  import { Input, Pill, Select } from 'polymorph-ui-components';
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

  function chipText(label: string, count: number | undefined): string {
    return count === undefined ? label : `${label} ${count}`;
  }

  function chipClasses(active: boolean): string {
    return active ? 'chip chip-active' : 'chip';
  }
</script>

<div class="filters">
  <div class="chips" role="group" aria-label="Category">
    <Pill
      text={chipText('All', counts?.all)}
      classes={chipClasses(filters.category === null)}
      onclick={() => onchange({ category: null })}
    />
    {#each CATEGORIES as category (category.id)}
      <Pill
        text={chipText(category.label, counts?.[category.id])}
        classes={chipClasses(filters.category === category.id)}
        onclick={() => onchange({ category: category.id })}
      />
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
    gap: var(--space-md);
    padding: var(--space-lg) var(--space-xl);
    border-bottom: var(--border-rule);
  }

  .chips,
  .controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-sm);
  }
</style>
