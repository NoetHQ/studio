import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

describe('home page', () => {
	it('increments the counter when the button is clicked', async () => {
		await render(Page);
		const button = page.getByRole('button', { name: 'Clicked 0 times' });
		await button.click();
		await expect.element(page.getByRole('button', { name: 'Clicked 1 times' })).toBeInTheDocument();
	});
});
