<script lang="ts">
	import '#lib/assets/fonts.css';
	import openSans from '#lib/assets/fonts/open-sans-latin-wght-normal.woff2?url';
	import caveat from '#lib/assets/fonts/caveat-latin-wght-normal.woff2?url';
</script>

<svelte:head>
	<title>The style guide for Pedro Tavares - Frontend developer</title>
	<meta name="description" content="Pedro Tavares, frontend developer" />
	<link rel="preload" href={openSans} as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="preload" href={caveat} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<p class="h1" aria-hidden="true">Pedro Tavares</p>

<h1 class="h2">Style guide v4</h1>

<p>Open sans and Caveat, every line on the grid</p>

<p class="label">Reviewed on November 2026</p>

<ol class="index">
	<li>Brand core</li>

	<li>Voice &amp; tone</li>

	<li>Colour &amp; type</li>

	<li>Wordmark</li>

	<li>Browser frame &amp; kit</li>

	<li>Baseline grid</li>

	<li>Do &amp; don't</li>

	<li>Tab</li>

	<li>Tab at every size</li>

	<li>Template: hook slide</li>

	<li>Template: call to action slide</li>

	<li>Template: infographic</li>
</ol>

<h2>Brand core</h2>

<aside class="box">
	<p class="label">Positioning | Working line</p>

	<p class="h3">
		The frontend consultant who helps companies make their digital products, lighter, faster and
		accessible, and shows them what that's worth.
	</p>
</aside>

<style>
	/* This page's CSS only loads on this page (no client-side navigation),
	   so it is global and overrides the root layout's defaults. */
	:global {
		:root {
			--font-body: 'Open Sans', system-ui, sans-serif;
			--font-display: 'Caveat', cursive;
			--color-light: #f9f9f0;
			--color-dark: #000;
			--color-accent: #c04d25;
			--color-background-light: #e5e2c7;
			--color-background-dark: #606060;
			--baseline: 1rem;
			--baseline-step: 1.5rem;
			--size-2xs: calc(var(--baseline) * 0.25);
			--size-xs: calc(var(--baseline) * 0.5);
			--size-s: calc(var(--baseline) * 0.75);
			--size-m: var(--baseline); /* 16px */
			--size-l: calc(var(--baseline) * 3); /* 48px */
			--size-xl: calc(var(--baseline) * 5); /* 80px */
			--size-2xl: calc(var(--baseline) * 8); /* 128px */
			--size-3xl: calc(var(--baseline) * 10); /* 160px */
		}

		* {
			box-sizing: border-box;
		}

		html {
			font-size: var(--baseline);
			line-height: var(--baseline-step);
			text-box: trim-both cap alphabetic;
		}

		body {
			background-color: var(--color-light);
			font-family: var(--font-body);
			position: relative;
			min-height: 100vh;
			margin: 0;
			padding: var(--size-l);
		}

		body::after {
			content: '';
			position: absolute;
			top: 0;
			right: 0;
			bottom: 0;
			left: 0;
			z-index: -3;
			display: block;
			background: linear-gradient(
				to bottom,
				hsla(150, 4%, 16%, 0.1),
				hsla(150, 4%, 16%, 0.1) 1px,
				transparent 1px,
				transparent
			);
			background-size: 100% var(--baseline);
		}

		h1,
		.h1,
		h2,
		.h2,
		h3,
		.h3,
		h4,
		.h4,
		h5,
		.h5,
		h6,
		.h6 {
			margin: 0;
		}

		h1,
		.h1 {
			text-shadow: 1px 1px 0px var(--color-dark);
			color: var(--color-accent);
			font-weight: 800;
			font-style: italic;
			font-size: var(--size-2xl);
			line-height: var(--size-3xl);
		}

		h2,
		.h2 {
			font-size: var(--size-xl);
			font-style: normal;
			font-weight: 800;
			line-height: var(--size-2xl);
			text-shadow: none;
			color: var(--color-dark);
		}

		h3,
		.h3 {
			font-size: var(--size-l);
			font-style: normal;
			font-weight: 800;
			line-height: var(--size-xl);
			text-shadow: none;
			color: var(--color-dark);
		}

		h4,
		.h4 {
			font-size: var(--size-m);
			font-style: normal;
			font-weight: 800;
			line-height: var(--size-l);
			text-shadow: none;
			color: var(--color-dark);
		}

		p {
			margin: 0;
		}

		.label {
			color: var(--color-background-dark);
			font-weight: 800;
			text-transform: uppercase;
		}

		.index {
			list-style-type: index;
			column-count: 2;
			max-width: 80ch;
		}

		.box {
			/* background-color: var(--color-background-light); */
			padding: var(--size-m) var(--size-l);
			border-radius: var(--size-s);
		}
	}

	@counter-style index {
		system: extends decimal-leading-zero;
		suffix: ' ';
	}
</style>
