<script lang="ts">
  import { Button, Icon } from 'polymorph-ui-components';
  import activity from '#assets/icons/activity.svg?raw';
  import { HEALTH_ORDER, STATUS_INFO } from '../helpers';
  import type { SourceHealthSummaryProps } from '../types';

  let { counts, onscans }: SourceHealthSummaryProps = $props();
</script>

<div class="summary">
  <span class="label">
    <span class="status-icon accent"><Icon svg={activity} /></span>
    Health
  </span>
  <span class="bar" role="img" aria-label="{counts.healthy} of {counts.all} healthy">
    {#each HEALTH_ORDER as health (health)}
      <span class="segment {health}" style:flex-grow={counts[health]}></span>
    {/each}
  </span>
  {#each HEALTH_ORDER as health (health)}
    <span class="pill {health}">
      <span class="status-icon"><Icon svg={STATUS_INFO[health].svg} /></span>
      <span class="number">{counts[health]}</span>
      {health}
    </span>
  {/each}
  <Button text="See scans" classes="link-button link-accent" onclick={onscans} />
</div>

<style>
  .summary {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-sm);
    margin-top: var(--space-xs);
    font-size: var(--text-sm);
    color: var(--color-muted);
  }

  .label {
    display: inline-flex;
    align-items: center;
    gap: var(--space-tight);
    margin-right: var(--space-2xs);
    font-size: var(--text-ui);
    font-weight: var(--weight-semibold);
    color: var(--color-ink);
  }

  .accent {
    --icon-svg-color: var(--color-accent);
  }

  .bar {
    display: inline-flex;
    gap: var(--space-2xs);
    width: var(--size-health-bar);
    height: var(--size-bar);
    margin-right: var(--space-xs);
    overflow: hidden;
    border-radius: var(--radius-bar);
    background: var(--color-sheet);
  }

  .segment.failing,
  .segment.degraded {
    min-width: var(--size-bar-min);
  }

  .pill {
    display: inline-flex;
    align-items: center;
    gap: var(--space-tight);
    height: var(--size-pill);
    padding: 0 var(--space-snug) 0 var(--space-tight);
    border-radius: var(--radius-full);
    font-size: var(--text-meta);
    color: var(--color-text);
  }

  .number {
    font-weight: var(--weight-bold);
    font-variant-numeric: tabular-nums;
    color: var(--tone);
  }

  .healthy {
    --tone: var(--color-healthy);
    --tone-soft: var(--color-healthy-soft);
  }

  .failing {
    --tone: var(--color-failing);
    --tone-soft: var(--color-failing-soft);
  }

  .degraded {
    --tone: var(--color-degraded);
    --tone-soft: var(--color-degraded-soft);
  }

  .disabled {
    --tone: var(--color-faint);
    --tone-soft: var(--color-quiet-soft);
  }

  .segment {
    background: var(--tone);
  }

  .disabled.segment {
    background: var(--color-quiet);
  }

  .pill {
    background: var(--tone-soft);
    --icon-svg-color: var(--tone);
  }
</style>
