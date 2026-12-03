<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>Pedro Tavares - Message not sent</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<header>
	<h1>Message not sent</h1>
</header>

<main>
	<p>
		Sorry, something went wrong and your message could not be sent. Please check that all fields are
		filled in and try again later.
	</p>

	<p>
		You can navigate back to the <a href={resolve('/contact')}>contact form</a> or
		<a href={resolve('/')}>the homepage</a>.
	</p>
</main>
