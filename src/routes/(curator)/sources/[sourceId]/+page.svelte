<script lang="ts">
  import { goto } from '$app/navigation';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import { SourceDetailPage } from '#modules/source-detail';

  let sourceId = $derived(page.params.sourceId ?? '');
</script>

<SourceDetailPage
  {sourceId}
  onback={() => void goto(resolve('/(curator)/sources'))}
  onedit={(id: string) =>
    void goto(resolve(`/(curator)/sources/[sourceId]?edit`, { sourceId: id }))}
  onranking={() => void goto(resolve('/(composer)/ranking/publishers'))}
  onremoved={() => void goto(resolve('/(curator)/sources'))}
/>
