<script lang="ts">
  import { Button, Icon } from 'polymorph-ui-components';
  import plus from '#assets/icons/plus.svg?raw';
  import upload from '#assets/icons/upload.svg?raw';
  import type { SourcesHeaderProps } from '../types';

  let { lede, onadd, onimport, summary }: SourcesHeaderProps = $props();
</script>

<header class="head">
  <div class="title">
    <h1>Sources</h1>
    {#if lede}
      <p class="lede">{lede}</p>
    {/if}
    {#if summary}
      {@render summary()}
    {/if}
  </div>
  <div class="actions">
    <Button text="Import CSV" classes="button-secondary" onclick={onimport}>
      {#snippet icon()}
        <Icon svg={upload} />
      {/snippet}
    </Button>
    <Button text="Add source" classes="button-primary" onclick={onadd}>
      {#snippet icon()}
        <Icon svg={plus} />
      {/snippet}
    </Button>
  </div>
</header>

<style>
  .head {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: var(--space-comfy) var(--space-2xl);
    padding: var(--space-header) var(--space-xl) var(--space-comfy);
  }

  .title {
    display: flex;
    flex-direction: column;
    gap: var(--space-tight);
    min-width: 0;
  }

  .lede {
    margin: 0;
    color: var(--color-muted);
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-sm);
  }
</style>
