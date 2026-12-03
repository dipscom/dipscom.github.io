<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>Pedro Tavares - Message sent</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<header>
	<h1>Thank you</h1>
</header>

<main>
	<p>Your message has been sent. I will get back to you as soon as I can.</p>

	<p><a href={resolve('/')}>Back to the homepage</a>.</p>
</main>
