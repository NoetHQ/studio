import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-svelte';
import SourcesEmpty from '../src/lib/client/modules/source-list/ui/SourcesEmpty.svelte';

describe('SourcesEmpty', () => {
  it('starts an import or adds a source of a category', async () => {
    const onadd = vi.fn();
    const onimport = vi.fn();
    const screen = await render(SourcesEmpty, { onadd, onimport });

    await screen.getByRole('button', { name: 'Import source CSV' }).click();
    await screen.getByRole('button', { name: /YouTube/ }).click();

    expect(onimport).toHaveBeenCalled();
    expect(onadd).toHaveBeenCalledWith('youtube');
  });
});
