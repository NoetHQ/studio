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
  <span class="bar" aria-hidden="true">
    {#each HEALTH_ORDER as health (health)}
      <span class="segment {health}" style:flex-grow={counts[health]}></span>
    {/each}
  </span>
  {#each HEALTH_ORDER as health (health)}
    <span class="chip {health}">
      <span class="status-icon"><Icon svg={STATUS_INFO[health].svg} /></span>
      <strong>{counts[health]}</strong>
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
  }

  .label {
    display: inline-flex;
    align-items: center;
    gap: var(--space-xs);
    color: var(--color-ink);
    font-weight: var(--weight-medium);
  }

  .accent {
    --icon-svg-color: var(--color-accent);
  }

  .bar {
    display: flex;
    gap: var(--space-2xs);
    width: var(--size-health-bar);
    height: var(--size-bar);
    margin-right: var(--space-sm);
  }

  .segment {
    border-radius: var(--radius-full);
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: var(--space-xs);
    padding: var(--space-2xs) var(--space-sm);
    border-radius: var(--radius-full);
    font-size: var(--text-sm);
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

  .chip {
    background: var(--tone-soft);
    color: var(--tone);
    --icon-svg-color: var(--tone);
  }
</style>
