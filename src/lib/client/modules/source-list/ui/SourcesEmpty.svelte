<script lang="ts">
  import { Button, Icon } from 'polymorph-ui-components';
  import plus from '#assets/icons/plus.svg?raw';
  import upload from '#assets/icons/upload.svg?raw';
  import { CATEGORIES } from '../helpers';
  import type { SourcesEmptyProps } from '../types';
  import SourcesHeader from './SourcesHeader.svelte';

  let { onadd, onimport }: SourcesEmptyProps = $props();
</script>

<section class="empty">
  <SourcesHeader
    lede="Sources are where Curator collects content from."
    onadd={() => onadd(null)}
    {onimport}
  />

  <div class="body">
    <h2>No sources yet</h2>
    <p class="intro">
      Import the source CSV to bring in the agreed list in one go, or add sources one at a time. You
      can add or remove sources at any point.
    </p>
    <div class="cta">
      <Button text="Import source CSV" classes="button-primary" onclick={onimport}>
        {#snippet icon()}
          <Icon svg={upload} />
        {/snippet}
      </Button>
      <Button text="Add a source" classes="button-secondary" onclick={() => onadd(null)}>
        {#snippet icon()}
          <Icon svg={plus} />
        {/snippet}
      </Button>
    </div>

    <h3>Supported categories</h3>
    <ul class="categories">
      {#each CATEGORIES as category (category.id)}
        <li>
          <Button classes="category-button" onclick={() => onadd(category.id)}>
            <span class="tile {category.id}"><Icon svg={category.svg} /></span>
            <span class="text">
              <strong>{category.label}</strong>
              <span>{category.hint}</span>
            </span>
          </Button>
        </li>
      {/each}
    </ul>
  </div>
</section>

<style>
  .empty {
    display: flex;
    flex-direction: column;
  }

  .cta {
    display: flex;
    gap: var(--space-sm);
  }

  .body {
    align-self: center;
    width: 100%;
    max-width: var(--size-empty);
    box-sizing: border-box;
    padding: var(--space-xl);
  }

  h2 {
    margin: var(--space-xl) 0 var(--space-md);
    font-family: var(--font-display);
    font-size: var(--text-hero);
    font-weight: var(--weight-semibold);
    letter-spacing: var(--tracking-tight);
    line-height: var(--leading-tight);
    color: var(--color-ink);
  }

  .intro {
    margin: 0 0 var(--space-xl);
    font-family: var(--font-display);
    font-size: var(--text-lead);
    line-height: var(--leading-lead);
    color: var(--color-text);
  }

  h3 {
    margin: var(--space-xl) 0 var(--space-sm);
    padding-top: var(--space-xl);
    font-size: var(--text-xs);
    font-weight: var(--weight-medium);
    letter-spacing: var(--tracking-wide);
    text-transform: uppercase;
    color: var(--color-muted);
  }

  .categories {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: var(--space-xl);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .categories li {
    border-top: var(--border-rule);
  }

  .tile {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--size-tile);
    height: var(--size-tile);
    border-radius: var(--radius-md);
  }

  .text {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-2xs);
    color: var(--color-muted);
  }

  .text strong {
    color: var(--color-ink);
    font-weight: var(--weight-medium);
  }

  .rss {
    background: var(--color-accent-soft);
    --icon-svg-color: var(--color-accent);
  }

  .website {
    background: var(--color-website-soft);
    --icon-svg-color: var(--color-website);
  }

  .x {
    background: var(--color-quiet-soft);
    --icon-svg-color: var(--color-ink);
  }

  .youtube {
    background: var(--color-youtube-soft);
    --icon-svg-color: var(--color-youtube);
  }

  .newsletter {
    background: var(--color-newsletter-soft);
    --icon-svg-color: var(--color-newsletter);
  }

  .podcast {
    background: var(--color-podcast-soft);
    --icon-svg-color: var(--color-podcast);
  }
</style>
