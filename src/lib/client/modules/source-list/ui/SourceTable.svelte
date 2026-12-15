<script lang="ts">
  import { Button, Icon } from 'polymorph-ui-components';
  import { STATUS_INFO, categoryLabel, formatAgo, sourceStatus } from '../helpers';
  import type { SourceTableProps } from '../types';

  let { sources, isLoaded, isLoading, isFiltered, onopen, ontoggle, onclear }: SourceTableProps =
    $props();

  let now = $derived(isLoaded ? Date.now() : 0);
</script>

<div class="table" role="table" aria-label="Sources" aria-busy={isLoading}>
  <div class="row head" role="row">
    <span role="columnheader">Source</span>
    <span role="columnheader" class="wide">Category</span>
    <span role="columnheader" class="wide">Schedule</span>
    <span role="columnheader">Health, last scan</span>
    <span role="columnheader" class="end">Enabled</span>
  </div>

  <div role="rowgroup" class:loading={isLoading && isLoaded}>
    {#if !isLoaded}
      {#if isLoading}
        <p class="note">Loading sources…</p>
      {/if}
    {:else if sources.length === 0}
      <div class="note">
        <span>{isFiltered ? 'No sources match these filters.' : 'No sources here yet.'}</span>
        {#if isFiltered}
          <Button text="Clear filters" classes="button-small" onclick={onclear} />
        {/if}
      </div>
    {:else}
      {#each sources as source (source.id)}
        {@const status = sourceStatus(source)}
        <div class="row" role="row" class:off={!source.enabled}>
          <span role="cell" class="source">
            <Button classes="source-link" onclick={() => onopen(source.id)}>
              <span class="stack">
                <span class="name">{source.name}</span>
                <span class="address">{source.address}</span>
              </span>
            </Button>
          </span>
          <span role="cell" class="wide">{categoryLabel(source.category)}</span>
          <span role="cell" class="wide">{source.schedule?.name ?? 'Manual'}</span>
          <span role="cell" class="health">
            <span class="status {status}">
              <span class="status-icon"><Icon svg={STATUS_INFO[status].svg} /></span>
              {STATUS_INFO[status].label}
            </span>
            {#if status !== 'scanning'}
              <span class="when">{formatAgo(source.lastScanAt, now)}</span>
            {/if}
          </span>
          <span role="cell" class="end">
            <button
              type="button"
              role="switch"
              class="switch"
              aria-checked={source.enabled}
              aria-label="Enable {source.name}"
              data-testid="toggle-{source.id}"
              onclick={() => ontoggle(source.id, !source.enabled)}
            >
              <span class="switch-knob"></span>
            </button>
          </span>
        </div>
      {/each}
    {/if}
  </div>
</div>

<style>
  .row {
    display: grid;
    grid-template-columns:
      minmax(0, 1.6fr) var(--size-col-category) var(--size-col-schedule)
      minmax(0, 1.2fr) var(--size-col-enabled);
    gap: var(--space-lg);
    align-items: center;
    padding: var(--space-row) var(--space-xl);
    border-bottom: var(--border-rule-soft);
  }

  .head {
    position: sticky;
    top: 0;
    z-index: 1;
    height: var(--size-head-row);
    padding-top: 0;
    padding-bottom: 0;
    border-top: var(--border-rule);
    border-bottom: var(--border-rule);
    background: var(--color-head);
    color: var(--color-muted);
    font-size: var(--text-xs);
    font-weight: var(--weight-semibold);
  }

  .loading {
    opacity: var(--opacity-busy);
    transition: opacity var(--duration-fast);
  }

  .end {
    display: flex;
    justify-content: flex-end;
  }

  .row:not(.head) .wide {
    color: var(--color-text);
    font-size: var(--text-control);
  }

  .source {
    min-width: 0;
  }

  .stack {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-2xs);
    width: 100%;
    min-width: 0;
    text-align: left;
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

  .note {
    display: flex;
    align-items: center;
    gap: var(--space-md);
    margin: 0;
    padding: var(--space-xl);
    color: var(--color-muted);
  }

  @media (max-width: 1100px) {
    .row {
      grid-template-columns: minmax(0, 1.6fr) minmax(0, 1.2fr) var(--size-col-enabled);
    }

    .wide {
      display: none;
    }
  }
</style>
