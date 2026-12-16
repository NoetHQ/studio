<script lang="ts">
  import { afterNavigate } from '$app/navigation';
  import { Banner, Button } from 'polymorph-ui-components';
  import { fetchSource, removeSource, toggleSource } from '../remote';
  import { sourceDetailStore } from '../store.svelte';
  import type { SourceDetailPageProps } from '../types';
  import RemoveSourcePanel from './RemoveSourcePanel.svelte';
  import SourceConfigPanel from './SourceConfigPanel.svelte';

  let {
    sourceId,
    onback,
    onedit,
    onranking,
    onremoved,
    actions,
    scan,
    recent
  }: SourceDetailPageProps = $props();

  let source = $derived(sourceDetailStore.data);

  afterNavigate(() => {
    void fetchSource(sourceId);
  });

  async function remove(): Promise<void> {
    if (await removeSource(sourceId)) {
      onremoved();
    }
  }
</script>

<svelte:head>
  <title>{source?.name ?? 'Source'} · Studio</title>
</svelte:head>

<section class="detail">
  <header class="head">
    <div class="title">
      <Button text="Sources" classes="link-button link-eyebrow" onclick={onback} />
      <h1>{source?.name ?? 'Source'}</h1>
      {#if source?.description}
        <p class="lede">{source.description}</p>
      {/if}
    </div>
    {#if actions && source}
      <div class="actions">{@render actions()}</div>
    {/if}
  </header>

  {#if sourceDetailStore.loadError}
    <div role="alert">
      <Banner
        text="Couldn't load this source: {sourceDetailStore.loadError}"
        classes="banner-error"
      >
        {#snippet rightContent()}
          <Button
            text="Try again"
            classes="button-secondary"
            onclick={() => void fetchSource(sourceId)}
          />
        {/snippet}
      </Banner>
    </div>
  {:else if !source}
    <p class="note">Loading source…</p>
  {:else}
    {#if sourceDetailStore.toggleError}
      <div role="alert">
        <Banner
          text="Couldn't change the source: {sourceDetailStore.toggleError}"
          classes="banner-error"
        />
      </div>
    {/if}
    {#if sourceDetailStore.removeError}
      <div role="alert">
        <Banner
          text="Couldn't remove the source: {sourceDetailStore.removeError}"
          classes="banner-error"
        />
      </div>
    {/if}

    <div class="layout">
      <div class="main">
        {#if scan}{@render scan()}{/if}
        {#if recent}{@render recent()}{/if}
      </div>
      <div class="aside">
        <SourceConfigPanel
          {source}
          onedit={() => onedit(sourceId)}
          onranking={() => onranking(sourceId)}
          ontoggle={(enabled: boolean) => void toggleSource(sourceId, enabled)}
        >
          <RemoveSourcePanel
            name={source.name}
            isRemoving={sourceDetailStore.isRemoving}
            onremove={() => void remove()}
          />
        </SourceConfigPanel>
      </div>
    </div>
  {/if}
</section>

<style>
  .detail {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .head {
    display: flex;
    flex-shrink: 0;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: var(--space-comfy) var(--space-2xl);
    padding: var(--space-header) var(--space-xl) var(--space-comfy);
    border-bottom: var(--border-rule);
  }

  .title {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-tight);
    min-width: 0;
  }

  .lede {
    margin: 0;
    color: var(--color-muted);
    font-size: var(--text-sm);
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-sm);
  }

  .note {
    margin: 0;
    padding: var(--space-xl);
    color: var(--color-muted);
  }

  .layout {
    display: grid;
    flex-grow: 1;
    min-height: 0;
    grid-template-columns: minmax(0, 1fr) var(--size-aside);
  }

  .main {
    min-width: 0;
    overflow-y: auto;
  }

  .aside {
    min-height: 0;
    border-left: var(--border-rule);
  }

  @media (max-width: 1100px) {
    .layout {
      align-content: start;
      grid-template-columns: minmax(0, 1fr);
      overflow-y: auto;
    }

    .main {
      overflow-y: visible;
    }

    .aside {
      border-left: var(--border-none);
    }
  }
</style>
