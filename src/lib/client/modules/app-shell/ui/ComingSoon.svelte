<script lang="ts">
  import { Icon } from 'polymorph-ui-components';
  import comingSoonSvg from '#assets/coming-soon.svg?raw';
  import type { ComingSoonProps } from '../types';

  let { title }: ComingSoonProps = $props();
</script>

<svelte:head>
  <title>{title} · Studio</title>
</svelte:head>

<section class="coming-soon">
  <h1>{title}</h1>
  <div class="art" role="img" aria-label="Coming soon">
    <Icon svg={comingSoonSvg} />
  </div>
</section>

<style>
  .coming-soon {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
    padding: var(--space-xl);
  }

  .art {
    width: 100%;
    max-width: var(--size-art);
    align-self: center;
  }
</style>
