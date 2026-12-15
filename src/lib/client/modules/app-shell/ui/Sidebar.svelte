<script lang="ts">
  import { goto } from '$app/navigation';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import { Button, Icon, ListItem } from 'polymorph-ui-components';
  import panelLeft from '#assets/icons/panel-left.svg?raw';
  import { NAV_SECTIONS, formatCount, isActive } from '../helpers';
  import { shellStore, toggleCollapsed } from '../store.svelte';
  import type { NavItemType, NavRouteType } from '../types';

  let summary = $derived(shellStore.summary);
  let isCollapsed = $derived(shellStore.isCollapsed);

  function navigate(route: NavRouteType): void {
    void goto(resolve(route));
  }

  function handleKeydown(event: KeyboardEvent, route: NavRouteType): void {
    if (event.defaultPrevented || (event.key !== 'Enter' && event.key !== ' ')) {
      return;
    }
    event.preventDefault();
    navigate(route);
  }

  function active(item: NavItemType): boolean {
    return isActive(page.url.pathname, resolve(item.route));
  }

  function countOf(item: NavItemType): number | null {
    return item.count && summary ? summary[item.count] : null;
  }
</script>

<nav class="sidebar" class:collapsed={isCollapsed} aria-label="Main">
  <div class="brand">
    {#if !isCollapsed}
      <span class="brand-mark"></span>
      <span class="brand-name">Noet</span>
    {/if}
    <Button
      classes="icon-button"
      ariaLabel={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      ariaExpanded={!isCollapsed}
      onclick={toggleCollapsed}
    >
      {#snippet icon()}
        <Icon svg={panelLeft} />
      {/snippet}
    </Button>
  </div>

  {#each NAV_SECTIONS as section (section.label)}
    <div class="section">
      {#if !isCollapsed}
        <div class="section-label">{section.label}</div>
      {/if}
      {#each section.items as item (item.route)}
        {#if isCollapsed}
          <Button
            classes={active(item) ? 'rail-item rail-item-active' : 'rail-item'}
            ariaLabel={item.label}
            onclick={() => navigate(item.route)}
          >
            {#snippet icon()}
              <Icon svg={item.svg} />
            {/snippet}
          </Button>
        {:else}
          {@const count = countOf(item)}
          <ListItem
            label={item.label}
            role="link"
            classes={active(item) ? 'nav-item nav-item-active' : 'nav-item'}
            onitemclick={() => navigate(item.route)}
            onkeydown={(event) => handleKeydown(event, item.route)}
          >
            {#snippet leftContent()}
              <Icon svg={item.svg} />
            {/snippet}
            {#snippet rightContent()}
              {#if count !== null && count > 0}
                <span class="count" class:alert={item.count === 'failingScans'}>
                  {formatCount(count)}
                </span>
              {/if}
            {/snippet}
          </ListItem>
        {/if}
      {/each}
    </div>
  {/each}

  <span class="spacer"></span>

  {#if summary?.edition && !isCollapsed}
    {@const edition = summary.edition}
    <Button
      classes="edition-card"
      onclick={() =>
        void goto(resolve('/(editions)/editions/[editionId]', { editionId: edition.id }))}
    >
      <span class="edition-number">{edition.number}</span>
      <span class="edition-text">
        <span class="edition-title">Edition in progress</span>
        <span class="edition-meta">
          {edition.approvedPages} of {edition.totalPages} pages approved
        </span>
      </span>
    </Button>
  {/if}

  {#if summary}
    <div class="user">
      <span class="avatar" aria-label="Signed in as {summary.user.name}">
        {summary.user.name.charAt(0)}
      </span>
      {#if !isCollapsed}
        <span class="user-name">{summary.user.name}</span>
      {/if}
    </div>
  {/if}
</nav>

<style>
  .sidebar {
    display: flex;
    flex-direction: column;
    gap: var(--space-xl);
    min-height: 100%;
    box-sizing: border-box;
    padding: var(--space-lg) var(--space-sm) var(--space-comfy) var(--space-comfy);
  }

  .collapsed {
    align-items: center;
    padding: var(--space-lg) 0 var(--space-comfy);
  }

  .brand {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    padding-left: var(--space-sm);
    color: var(--color-ink);
  }

  .collapsed .brand {
    padding-left: 0;
  }

  .brand-mark {
    width: var(--size-brand-mark);
    height: var(--size-brand-height);
    background: var(--color-accent);
  }

  .brand-name {
    flex-grow: 1;
    font-family: var(--font-display);
    font-size: var(--text-lg);
    font-weight: var(--weight-semibold);
    letter-spacing: var(--tracking-tight);
  }

  .section {
    display: flex;
    flex-direction: column;
    gap: var(--space-2xs);
  }

  .section-label {
    padding: 0 var(--space-snug) var(--space-tight);
    font-size: var(--text-xs);
    font-weight: var(--weight-semibold);
    color: var(--color-muted);
  }

  .count {
    align-self: center;
    font-size: var(--text-xs);
    font-variant-numeric: tabular-nums;
    color: var(--color-faint);
  }

  .alert {
    font-weight: var(--weight-semibold);
    color: var(--color-failing);
  }

  .spacer {
    flex-grow: 1;
  }

  .edition-number {
    font-family: var(--font-display);
    font-size: var(--text-mark);
    font-weight: var(--weight-semibold);
    line-height: var(--leading-none);
    color: var(--color-ink);
  }

  .edition-text {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .edition-title {
    font-size: var(--text-meta);
    font-weight: var(--weight-semibold);
    color: var(--color-ink);
  }

  .edition-meta {
    font-size: var(--text-xs);
    color: var(--color-muted);
  }

  .user {
    display: flex;
    align-items: center;
    gap: var(--space-snug);
    padding: 0 var(--space-2xs) 0 var(--space-sm);
  }

  .collapsed .user {
    padding: 0;
  }

  .avatar {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: var(--size-avatar);
    height: var(--size-avatar);
    border-radius: var(--radius-full);
    background: var(--color-avatar);
    color: var(--color-text);
    font-size: var(--text-xs);
    font-weight: var(--weight-semibold);
  }

  .user-name {
    font-size: var(--text-control);
    font-weight: var(--weight-medium);
  }
</style>
