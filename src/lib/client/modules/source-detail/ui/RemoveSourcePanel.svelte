<script lang="ts">
  import { Button } from 'polymorph-ui-components';
  import type { RemoveSourcePanelProps } from '../types';

  let { name, isRemoving, onremove }: RemoveSourcePanelProps = $props();

  let isConfirming = $state(false);
</script>

<section class="panel" aria-labelledby="remove-title">
  <h3 id="remove-title">Remove source</h3>
  <p>Removes {name} from the active list. Items already collected stay in the archive.</p>
  <div class="actions">
    {#if isConfirming}
      <Button
        text={isRemoving ? 'Removing…' : `Remove ${name}`}
        classes="button-small button-danger"
        disabled={isRemoving}
        onclick={onremove}
      />
      <Button
        text="Cancel"
        classes="button-small"
        disabled={isRemoving}
        onclick={() => (isConfirming = false)}
      />
    {:else}
      <Button
        text="Remove source"
        classes="button-small button-danger"
        onclick={() => (isConfirming = true)}
      />
    {/if}
  </div>
</section>

<style>
  .panel {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
  }

  h3 {
    margin: 0;
    color: var(--color-ink);
    font-size: var(--text-control);
    font-weight: var(--weight-semibold);
  }

  p {
    margin: 0;
    color: var(--color-muted);
    font-size: var(--text-ui);
  }

  .actions {
    display: flex;
    gap: var(--space-sm);
  }
</style>
