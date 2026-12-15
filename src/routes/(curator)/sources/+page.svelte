<script lang="ts">
  import { goto } from '$app/navigation';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import type { SourceCategoryType } from '#generated';
  import { ComingSoon } from '#modules/app-shell';
  import { SourceListPage } from '#modules/source-list';

  function openAddDrawer(category: SourceCategoryType | null): void {
    const params = new URLSearchParams(page.url.search);
    params.set('new', category ?? '');
    void goto(resolve(`/(curator)/sources?${params.toString()}`));
  }
</script>

<SourceListPage
  onadd={openAddDrawer}
  onimport={() => void goto(resolve('/(curator)/sources/import'))}
  onopen={(sourceId: string) => void goto(resolve('/(curator)/sources/[sourceId]', { sourceId }))}
  onscans={() => void goto(resolve('/(curator)/scans'))}
>
  {#snippet devices()}
    <ComingSoon title="Collection devices" />
  {/snippet}
</SourceListPage>
