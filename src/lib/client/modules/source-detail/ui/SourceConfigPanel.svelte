<script lang="ts">
  import { Button, Icon, Toggle } from 'polymorph-ui-components';
  import edit from '#assets/icons/edit.svg?raw';
  import {
    addedViaText,
    addressLabel,
    categoryText,
    nextScanText,
    rankingWeightText
  } from '../helpers';
  import type { SourceConfigPanelProps } from '../types';

  let { source, onedit, onranking, ontoggle, children }: SourceConfigPanelProps = $props();
</script>

<aside class="panel" aria-labelledby="config-title">
  <header class="head">
    <h2 id="config-title">Configuration</h2>
    <Button text="Edit" classes="button-small button-ghost" onclick={onedit}>
      {#snippet icon()}
        <Icon svg={edit} />
      {/snippet}
    </Button>
  </header>

  <div class="body">
    <dl class="fields">
      <div>
        <dt>Category</dt>
        <dd>{categoryText(source)}</dd>
      </div>
      <div>
        <dt>Section</dt>
        <dd>{source.sectionName ?? 'None'}</dd>
      </div>
      <div>
        <dt>{addressLabel(source.category)}</dt>
        <dd>{source.address}</dd>
      </div>
      <div>
        <dt>Schedule</dt>
        <dd>{source.schedule?.name ?? 'Manual'}</dd>
      </div>
      <div>
        <dt>Next scheduled scan</dt>
        <dd>{nextScanText(source.nextScanAt, Date.now())}</dd>
      </div>
      <div>
        <dt>Added</dt>
        <dd>{addedViaText(source)}</dd>
      </div>
    </dl>

    <div class="row">
      <span class="text">
        <span class="label">Ranking weight</span>
        <span class="hint">{rankingWeightText(source)}</span>
      </span>
      <span class="nowrap">
        <Button text="Change in Ranking" classes="link-button link-accent" onclick={onranking} />
      </span>
    </div>

    <div class="row last">
      <span class="text">
        <span class="label">Source enabled</span>
        <span class="hint">
          {source.enabled ? 'Included in scheduled scans' : 'Left out of scheduled scans'}
        </span>
      </span>
      <Toggle
        text="Source enabled"
        checked={source.enabled}
        classes="toggle-switch"
        testId="toggle-source"
        onclick={ontoggle}
      />
    </div>

    {#if children}{@render children()}{/if}
  </div>
</aside>

<style>
  .panel {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 0;
  }

  .head {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: space-between;
    min-height: var(--size-panel-head);
    padding: 0 var(--space-lg) 0 var(--space-aside);
    box-sizing: border-box;
    border-bottom: var(--border-rule-soft);
  }

  h2 {
    margin: 0;
    color: var(--color-ink);
    font-size: var(--text-sm);
    font-weight: var(--weight-semibold);
  }

  .body {
    display: flex;
    flex-grow: 1;
    flex-direction: column;
    gap: var(--space-aside);
    min-height: 0;
    padding: var(--space-gutter) var(--space-aside);
    overflow-y: auto;
  }

  .fields {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-comfy) var(--space-gutter);
    margin: 0;
  }

  .fields div {
    display: flex;
    flex-direction: column;
    gap: var(--space-field);
  }

  dt {
    color: var(--color-muted);
    font-size: var(--text-xs);
  }

  dd {
    margin: 0;
    color: var(--color-ink);
    font-size: var(--text-control);
    font-weight: var(--weight-medium);
    overflow-wrap: anywhere;
  }

  .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-md);
    padding: var(--space-comfy) 0;
    border-top: var(--border-rule-soft);
  }

  .last {
    border-bottom: var(--border-rule-soft);
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: var(--space-2xs);
  }

  .label {
    color: var(--color-ink);
    font-size: var(--text-control);
    font-weight: var(--weight-semibold);
  }

  .hint {
    color: var(--color-muted);
    font-size: var(--text-meta);
  }

  .nowrap {
    white-space: nowrap;
  }
</style>
