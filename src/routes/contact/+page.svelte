<svelte:head>
	<title>Pedro Tavares - Contact</title>
	<meta name="description" content="Get in touch with Pedro Tavares" />
</svelte:head>

<header>
	<h1>Contact me</h1>
</header>

<main>
	<form method="POST" action="/api/contact">
		<label for="email">Email:</label>
		<input
			id="email"
			name="email"
			type="email"
			autocomplete="email"
			placeholder="your.email@example.com"
			maxlength="254"
			required
		/>

		<label for="message">Message:</label>
		<textarea
			id="message"
			name="message"
			rows="8"
			maxlength="5000"
			placeholder="Hello Pedro, I would like to introduce myself and discuss a potential collaboration..."
			required></textarea>

		<div hidden>
			<label for="company">Leave this field empty</label>
			<input id="company" name="company" type="text" tabindex="-1" autocomplete="off" />
		</div>

		<p>Your message is emailed to me and only used to reply to you.</p>

		<button type="submit">Send message</button>
	</form>
</main>

<style>
	form {
		display: grid;
	}

	form > input,
	form > textarea,
	button[type='submit'] {
		font-family: inherit;
		font-size: inherit;
		line-height: inherit;
		padding: 0.25rem 0.5rem;
	}

	form > input {
		margin-bottom: 1rem;
	}

	button[type='submit'] {
		justify-self: start;
	}
</style>
