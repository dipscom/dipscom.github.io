<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>Projects - Pedro Tavares</title>
	<meta name="description" content="Projects by Pedro Tavares" />
</svelte:head>

<header>
	<h1>Projects</h1>
</header>

<main>
	<p>Back to the <a href={resolve('/')}>home page</a>.</p>

	<p>
		I have just started to document my previous works and experiments. I will be adding more
		projects in the future.
	</p>

	<h2>Ali Dempster Art</h2>

	<p>
		Ali is a contemporary sculptor and artist and a friend. I built his website in
		<time datetime="2026">2026</time> as a little side project. It is a simple static website built
		with SvelteKit and deployed on Netlify. You should
		<a href="https://www.alidempsterartist.co.uk" rel="noreferrer">visit Ali's website</a>.
	</p>

	<h2>Language of flowers</h2>

	<p>
		This was a project I did in <time datetime="2017">2017</time>, while contracting for
		<a href="https://www.kota.co.uk" rel="noreferrer">Kota Creative</a>. It allows the user to
		create a bouquet of flowers and send it as a message based on the flowers chosen.
	</p>

	<p>
		The project was built with React, and it was one of my first experiences with the framework.
	</p>

	<p>
		You can see a
		<a href="https://language-of-flowers-2017.pedrotavares.com" rel="noreferrer">
			live stripped down version of the original project
		</a>
		and see
		<a href="https://github.com/dipscom/language-of-flowers/tree/v-2017" rel="noreferrer">
			the 2017 code in Github
		</a>. You can also see a
		<a href="https://language-of-flowers.pedrotavares.com" rel="noreferrer">
			live revamped version of the project
		</a>
		I did in <time datetime="2026">2026</time> with the contemporary version of React and the
		<a href="https://github.com/dipscom/language-of-flowers" rel="noreferrer">
			source code in Github
		</a>.
	</p>
</main>
