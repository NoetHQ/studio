<script lang="ts">
  import { goto } from '$app/navigation';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import { Icon, ListItem } from 'polymorph-ui-components';
  import { NAV_SECTIONS, isActive } from '../helpers';
  import type { NavRouteType } from '../types';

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
</script>

<nav class="sidebar" aria-label="Main">
  <div class="brand">
    <span class="brand-mark"></span>
    <span class="brand-name">Noet</span>
  </div>

  {#each NAV_SECTIONS as section (section.label)}
    <div class="section">
      <div class="section-label">{section.label}</div>
      {#each section.items as item (item.route)}
        <ListItem
          label={item.label}
          role="link"
          classes={isActive(page.url.pathname, resolve(item.route))
            ? 'nav-item nav-item-active'
            : 'nav-item'}
          onitemclick={() => navigate(item.route)}
          onkeydown={(event) => handleKeydown(event, item.route)}
        >
          {#snippet leftContent()}
            <Icon svg={item.svg} />
          {/snippet}
        </ListItem>
      {/each}
    </div>
  {/each}
</nav>

<style>
  .sidebar {
    display: flex;
    flex-direction: column;
    gap: var(--space-xl);
    box-sizing: border-box;
    padding: var(--space-lg) var(--space-sm) var(--space-lg) var(--space-lg);
  }

  .brand {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    padding-left: var(--space-sm);
    color: var(--color-ink);
  }

  .brand-mark {
    width: var(--size-brand-mark);
    height: var(--text-lg);
    background: var(--color-accent);
  }

  .brand-name {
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
    padding: 0 var(--space-sm) var(--space-xs);
    font-size: var(--text-xs);
    font-weight: var(--weight-semibold);
    color: var(--color-muted);
  }
</style>
