<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { APP_NAME } from '#lib/shared/constants/index.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>{APP_NAME}</title>
</svelte:head>

{@render children()}
