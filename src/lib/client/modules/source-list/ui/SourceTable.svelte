<script lang="ts">
  import { Button, Icon, RelativeTime, Toggle } from 'polymorph-ui-components';
  import { STATUS_INFO, categoryLabel, sourceStatus } from '../helpers';
  import type { SourceTableProps } from '../types';

  let { sources, isLoaded, isLoading, isFiltered, onopen, ontoggle, onclear }: SourceTableProps =
    $props();
</script>

<table class="table" class:loading={isLoading && isLoaded} aria-busy={isLoading}>
  <thead>
    <tr>
      <th scope="col">Source</th>
      <th scope="col" class="wide">Category</th>
      <th scope="col" class="wide">Schedule</th>
      <th scope="col">Health, last scan</th>
      <th scope="col" class="end">Enabled</th>
    </tr>
  </thead>
  <tbody>
    {#if !isLoaded}
      {#if isLoading}
        <tr>
          <td colspan="5" class="note">Loading sources…</td>
        </tr>
      {/if}
    {:else if sources.length === 0}
      <tr>
        <td colspan="5" class="note">
          <span>{isFiltered ? 'No sources match these filters.' : 'No sources here yet.'}</span>
          {#if isFiltered}
            <Button text="Clear filters" classes="button-secondary" onclick={onclear} />
          {/if}
        </td>
      </tr>
    {:else}
      {#each sources as source (source.id)}
        {@const status = sourceStatus(source)}
        <tr class:off={!source.enabled}>
          <td>
            <Button text={source.name} classes="link-button" onclick={() => onopen(source.id)} />
            <div class="address">{source.address}</div>
          </td>
          <td class="wide">{categoryLabel(source.category)}</td>
          <td class="wide">{source.schedule?.name ?? 'Manual'}</td>
          <td>
            <span class="status {status}">
              <span class="status-icon"><Icon svg={STATUS_INFO[status].svg} /></span>
              {STATUS_INFO[status].label}
            </span>
            {#if status !== 'scanning'}
              <span class="when">
                {#if source.lastScanAt}
                  <RelativeTime date={source.lastScanAt} format="short" />
                {:else}
                  Never scanned
                {/if}
              </span>
            {/if}
          </td>
          <td class="end">
            <Toggle
              text="Enable {source.name}"
              checked={source.enabled}
              classes="row-toggle"
              testId="toggle-{source.id}"
              onclick={(checked) => ontoggle(source.id, checked)}
            />
          </td>
        </tr>
      {/each}
    {/if}
  </tbody>
</table>

<style>
  .table {
    width: 100%;
    border-spacing: 0;
    transition: opacity var(--duration-fast);
  }

  .loading {
    opacity: var(--opacity-busy);
  }

  @media (max-width: 1100px) {
    .wide {
      display: none;
    }
  }

  th,
  td {
    padding: var(--space-md) var(--space-xl);
    border-bottom: var(--border-rule);
    text-align: left;
    vertical-align: middle;
  }

  th {
    position: sticky;
    top: 0;
    z-index: 1;
    padding-top: var(--space-sm);
    padding-bottom: var(--space-sm);
    background: var(--color-ground);
    color: var(--color-muted);
    font-size: var(--text-xs);
    font-weight: var(--weight-medium);
  }

  .end {
    text-align: right;
  }

  .address {
    overflow-wrap: anywhere;
  }

  .address,
  .when {
    color: var(--color-faint);
    font-size: var(--text-xs);
  }

  .when {
    margin-left: var(--space-sm);
    white-space: nowrap;
  }

  .off {
    color: var(--color-faint);
  }

  .status {
    display: inline-flex;
    align-items: center;
    gap: var(--space-xs);
    font-weight: var(--weight-medium);
  }

  .healthy {
    color: var(--color-healthy);
    --icon-svg-color: var(--color-healthy);
  }

  .degraded {
    color: var(--color-degraded);
    --icon-svg-color: var(--color-degraded);
  }

  .failing {
    color: var(--color-failing);
    --icon-svg-color: var(--color-failing);
  }

  .disabled {
    color: var(--color-faint);
    font-weight: var(--weight-regular);
    --icon-svg-color: var(--color-faint);
  }

  .scanning {
    color: var(--color-ink);
    --icon-svg-color: var(--color-ink);
  }

  .note {
    padding-top: var(--space-xl);
    padding-bottom: var(--space-xl);
    color: var(--color-muted);
  }

  .note span {
    margin-right: var(--space-md);
  }
</style>
