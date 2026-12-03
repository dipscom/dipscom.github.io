<script lang="ts">
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<div class="page">
	{@render children()}
</div>

<style>
	:global(html) {
		font-family: system-ui, sans-serif;
		font-size: 16px;
		font-size: clamp(16px, 1rem + 0.5vw, 22px);
		line-height: 1.5;
	}

	:global(body) {
		margin: 1rem;
	}

	:global(h1) {
		font-size: 3rem;
	}

	.page {
		margin: 0 auto;
		max-width: 75ch;
	}
</style>
