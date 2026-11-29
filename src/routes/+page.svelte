<script lang="ts">
	import { Button } from 'polymorph-ui-components';
	import { APP_NAME } from '#lib/shared/constants/index.js';

	let clicks = $state(0);
</script>

<main>
	<h1>{APP_NAME}</h1>
	<Button text="Clicked {clicks} times" onclick={() => (clicks += 1)} />
</main>

<style>
	main {
		display: grid;
		gap: 16px;
		justify-items: start;
		padding: 48px;
	}
</style>
