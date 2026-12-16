<script lang="ts">
  import { Button, Icon, Table, Toggle } from 'polymorph-ui-components';
  import { STATUS_INFO, categoryLabel, formatAgo, sourceStatus } from '../helpers';
  import type { SourceTableProps } from '../types';

  let { sources, isLoaded, isLoading, isFiltered, onopen, ontoggle, onclear }: SourceTableProps =
    $props();

  const HEADERS = ['Source', 'Category', 'Schedule', 'Health, last scan', 'Enabled'];

  let now = $derived(isLoaded ? Date.now() : 0);
  let rows = $derived(
    sources.map((source) => [
      source.name,
      categoryLabel(source.category),
      source.schedule?.name ?? 'Manual',
      sourceStatus(source),
      source.enabled
    ])
  );
</script>

<div class="table" class:loading={isLoading && isLoaded} aria-busy={isLoading}>
  <Table
    tableHeaders={HEADERS}
    tableData={rows}
    sortable={false}
    stickyHeader
    caption="Sources"
    classes="sources-table"
  >
    {#snippet cell(value, rowIndex, colIndex)}
      {@const source = sources[rowIndex]}
      {@const status = sourceStatus(source)}
      {#if colIndex === 0}
        <Button classes="source-link" onclick={() => onopen(source.id)}>
          <span class="stack" class:off={!source.enabled}>
            <span class="name">{source.name}</span>
            <span class="address">{source.address}</span>
          </span>
        </Button>
      {:else if colIndex === 1 || colIndex === 2}
        {value}
      {:else if colIndex === 3}
        <span class="health">
          <span class="status {status}">
            <span class="status-icon"><Icon svg={STATUS_INFO[status].svg} /></span>
            {STATUS_INFO[status].label}
          </span>
          {#if status !== 'scanning'}
            <span class="when">{formatAgo(source.lastScanAt, now)}</span>
          {/if}
        </span>
      {:else}
        <span class="end">
          <Toggle
            text="Enable {source.name}"
            checked={source.enabled}
            classes="toggle-switch"
            testId="toggle-{source.id}"
            onclick={(enabled: boolean) => ontoggle(source.id, enabled)}
          />
        </span>
      {/if}
    {/snippet}
    {#snippet empty()}
      {#if !isLoaded}
        <span class="note">{isLoading ? 'Loading sources…' : ''}</span>
      {:else}
        <span class="note">
          {isFiltered ? 'No sources match these filters.' : 'No sources here yet.'}
          {#if isFiltered}
            <Button text="Clear filters" classes="button-small" onclick={onclear} />
          {/if}
        </span>
      {/if}
    {/snippet}
  </Table>
</div>

<style>
  .loading {
    opacity: var(--opacity-busy);
    transition: opacity var(--duration-fast);
  }

  .stack {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-2xs);
    width: 100%;
    min-width: 0;
    text-align: left;
    word-break: normal;
  }

  .name {
    color: var(--color-ink);
    font-size: var(--text-sm);
    font-weight: var(--weight-semibold);
  }

  .off .name {
    color: var(--color-muted);
  }

  .address {
    max-width: 100%;
    overflow: hidden;
    color: var(--color-faint);
    font-size: var(--text-meta);
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .health {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-2xs) var(--space-snug);
    word-break: normal;
  }

  .status {
    display: inline-flex;
    align-items: center;
    gap: var(--space-tight);
    color: var(--tone);
    font-size: var(--text-ui);
    font-weight: var(--weight-semibold);
    --icon-svg-color: var(--tone);
  }

  .healthy {
    --tone: var(--color-healthy);
  }

  .degraded {
    --tone: var(--color-degraded);
  }

  .failing {
    --tone: var(--color-failing);
  }

  .disabled {
    --tone: var(--color-faint);
  }

  .scanning {
    --tone: var(--color-scanning);
  }

  .when {
    color: var(--color-muted);
    font-size: var(--text-meta);
    white-space: nowrap;
  }

  .end {
    display: flex;
    justify-content: flex-end;
  }

  .note {
    display: flex;
    align-items: center;
    gap: var(--space-md);
    color: var(--color-muted);
    word-break: normal;
  }
</style>
