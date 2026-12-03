<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>Pedro Tavares - Frontend developer</title>
	<meta name="description" content="Pedro Tavares, frontend developer" />
</svelte:head>

<header>
	<h1>Pedro Tavares</h1>
</header>

<main>
	<p>
		I am a professional with over 20 years of experience in the digital industry, 11 of those as a
		frontend developer. I have a strong background in HTML, CSS and JavaScript. I am passionate
		about creating beautiful and functional user interfaces, that are accessible and performant.
	</p>

	<p>
		My career started as a CGI generalist, working on short films, commercials and web-based
		animations. Then I landed a job working with Flash creating web-banners for the entertainment
		industry. Once the Flash era ended, I moved to HTML, CSS and JavaScript, and I have been working
		with these technologies ever since.
	</p>

	<p>
		Over the years I have worked in many different projects with many different tech setups and team
		sizes: from small static webisites to large web applications, interactive screens for trade
		shows, gamified experiences, mobile-first designs and 3D visualisations. The only constant in
		all these projects has been the need to adapt and learn. I am confident in my ability to absorb
		new information and work with it.
	</p>

	<p>
		If you want to get in touch, you can reach me via
		<a href="https://www.linkedin.com/in/pedromedeirostavares/" target="_blank" rel="noreferrer">
			my profile on LinkedIn
		</a>.
	</p>

	<p>
		You can also see a list of my
		<a href={resolve('/projects')}>projects</a>.
	</p>

	<h2>Professional experience</h2>

	<ol class="projects">
		<li class="project">
			<div class="heading">
				<h3>Above Surveying</h3>

				<p class="project-link">
					<a href="https://www.abovesurveying.com/" target="_blank" rel="noreferrer">
						www.abovesurveying.com
					</a>
				</p>

				<p class="project-dates">
					<time datetime="2022-03">March 2022</time> &ndash;
					<time datetime="2026-07">July 2026</time>
				</p>
			</div>

			<p>
				Led the frontend development of a web application that allows companies to manage and track
				the status of their solar farms.
			</p>

			<p>
				Implemented a design system and component library using
				<b>Storybook</b>, allowing for a more consistent and efficient development process.
				Introduced the use of <b>Playwright</b> for E2E testing and <b>Percy</b> for visual regression
				testing, ensuring that the application remains stable and visually consistent across updates.
			</p>

			<p>
				Led the migration of the frontend codebase from a legacy PHP and jQuery setup to a modern <b>
					Svelte
				</b>
				and <b>TypeScript</b> architecture, improving performance and maintainability and was
				responsible for setting up the <b>UX and UI patterns</b> and components.
			</p>

			<p>
				Mentored team members on best practices for frontend development, including end-to-end,
				visual regression testing and Svelte component development. Participated in <b>
					code reviews
				</b> and provided feedback to ensure that the codebase remains clean and maintainable.
			</p>

			<p>
				<b>Envisaged and implemented a MVC-inspired architecture</b> for the frontend codebase leveraging
				Svelte's reactive runes resulting in a more modular, scalable and maintainable codebase.
			</p>

			<p>
				Implemented several <b>Leaflet.js</b> maps with custom markers, inputs, overlays and popups of
				varying levels of complexity and data density.
			</p>

			<p>
				Took part in discusions and planning of the backend
				<b>REST API</b> endpoints, ensuring that the frontend and backend are well integrated and that
				the data is structured in a way that is easy to consume and manipulate on the frontend.
			</p>

			<p>
				Made use of <b>Claude Code</b> to refactor large sections of the codebase into the new
				MVC-inspired architecture, to develop new section of the application following the new
				standards, to create new Playwright Page Object Models and tests, to perform a pre-commit
				code review and enforce linting rules. The project also used
				<b>GitLab's AI-assisted code review tool</b> prior to the human code review, which helped to catch
				potential issues and improve the overall quality of the codebase.
			</p>
		</li>

		<li class="project">
			<div class="heading">
				<h3>Absurd</h3>

				<p class="project-link">
					<a href="https://www.thisisabsurd.com/" target="_blank" rel="noreferrer">
						www.thisisabsurd.com
					</a>
				</p>

				<p class="project-dates">
					<time datetime="2021-12">December 2021</time> &ndash;
					<time datetime="2022-02">February 2022</time>
				</p>
			</div>

			<p>
				Built static and dynamic <b>Vue</b> components for a large payment processing platform
				consuming <b>REST API</b> endpoints. Worked alongside <b>Umbraco</b> developers to implement
				these components into Umbraco's Razor templates. Also improved the
				<b>HTML</b> and <b>CSS</b> structure in several previously built components.
			</p>
		</li>

		<li class="project">
			<div class="heading">
				<h3>RPAIR</h3>

				<p class="project-link"><!-- blank --></p>

				<p class="project-dates">
					<time datetime="2021-02">February 2021</time> &ndash;
					<time datetime="2021-12">December 2021</time>
				</p>
			</div>

			<p>
				Responsible for the frontend development of an online marketplace that connects users with
				service providers, allowing users to manage and track their watch and jewelry repair
				requests.
			</p>

			<p>
				Introduced the <b>BEM methodology</b> and implemented <b>SASS</b>, dramatically reducing the
				fileweight and complexity of the CSS codebase. Also reduced the JavaScript payload and
				improved the page's performance.
			</p>

			<p>
				Introduced E2E testing using <b>Cypress</b> and the use of <b>Svelte</b> for the dynamic
				components of the website. Consolidated repeated <b>PHP</b> into reusable customizable partials
				and removed redundant code.
			</p>

			<p>
				The company has now ceased trading and the website that is online is not the product that I
				worked on.
			</p>
		</li>

		<li class="project">
			<div class="heading">
				<h3>PostScript Medical</h3>

				<p class="project-link">
					<a href="https://www.postscriptmedical.com/" target="_blank" rel="noreferrer">
						www.postscriptmedical.com
					</a>
				</p>

				<p class="project-dates">
					<time datetime="2020-09">September 2020</time> &ndash;
					<time datetime="2021-02">February 2021</time>
				</p>
			</div>

			<p>
				Sole developer and infrastructure architect, responsible for the full technical delivery of
				an MVP trialled by two London NHS hospitals; the trial was well received, with some adoption
				of the tool among trial users.
			</p>

			<p>
				Built a web application that allows medical professionals to annotate and share
				medically-accurate images. The application was built using <b>Svelte</b> and involved the creation
				of a custom drawing tool that allowed users to write and draw using any pointer device, including
				their fingers as well as typing text and adding shapes.
			</p>

			<p>
				I also built the marketing website for the application, which included a signup flow built
				using <b>Netlify Forms</b> and custom <b>serverless functions</b> that created a new user in
				the web application and sent them an email with their login credentials via <b>Postmark</b>.
				It also included a <b>Stripe</b> integration that allowed the user to choose a subscription plan
				and later manage it.
			</p>
		</li>

		<li class="project">
			<div class="heading">
				<h3>Branthill Computing Limited</h3>

				<p class="project-link" aria-hidden="true"><!-- blank --></p>

				<p class="project-dates">
					<time datetime="2019-07">July 2019</time> &ndash;
					<time datetime="2020-08">August 2020</time>
				</p>
			</div>

			<p>
				Worked as part of a team on Slim4 a web-based reimplementation of a legacy Java stock
				management and forecasting system used by large, global companies. Created several dynamic
				components using
				<b>Vue</b> and assembled several sections of the application using their proprietary
				component library. Consumed <b>REST API</b> endpoints to provide data to the user interface.
			</p>
		</li>

		<li class="project">
			<div class="heading">
				<h3>The Team</h3>

				<p class="project-link">
					<a href="https://www.theteam.co.uk/" target="_blank" rel="noreferrer">
						www.theteam.co.uk
					</a>
				</p>

				<p class="project-dates">
					<time datetime="2019-06">June 2019</time>
				</p>
			</div>

			<p>
				Using <b>Three.js</b> and <b>Svelte</b> built a microsite for their client
				<a href="https://www.arcadis.com/" target="_blank" rel="noreferrer">Arcadis</a>
				of a <b>interactive 3D map</b> two stylized cities showcasing transportation technologies being
				developed for the near future.
			</p>

			<p>
				Participated in the strategy development and guided the technical choices for the project.
				Liaised with the client to report progress and manage expectations.
			</p>
		</li>

		<li class="project">
			<div class="heading">
				<h3>Iris Worldwide</h3>

				<p class="project-link">
					<a href="https://www.iris-worldwide.com/" target="_blank" rel="noreferrer">
						www.iris-worldwide.com
					</a>
				</p>

				<p class="project-dates">
					<time datetime="2019-03">April 2019</time> &ndash;
					<time datetime="2019-06">May 2019</time>
				</p>
			</div>

			<p>
				Built a one-page interactive brouchure site for the launch of Samsung's Galaxy Fold. The
				site was built using vanilla
				<b>JavaScript</b>, <b>HTML</b>, <b>CSS</b> and <b>GSAP</b> for the animations. The site was built
				to be fully responsive and accessible, with a focus on performance and user experience.
			</p>
		</li>

		<li class="project">
			<div class="heading">
				<h3>Jerram Digital Marketing</h3>

				<p class="project-link">
					<a href="https://jerram.co.uk/" target="_blank" rel="noreferrer">www.jerram.co.uk</a>
				</p>

				<p class="project-dates">
					<time datetime="2019-06">March 2019</time>
				</p>
			</div>

			<p>
				Built a side-scrolling interactive explainer for Hitachi's Connected Islands initiative. The
				site was built using vanilla
				<b>JavaScript</b>, <b>HTML</b>, <b>CSS</b>, <b>SVG</b> and <b>GSAP</b>. It involved creating
				several sections of animated SVG graphs and illustrations that were triggered as the user
				scrolled and clicked on various elements.
			</p>
		</li>

		<li class="project">
			<div class="heading">
				<h3>KoffeeCup</h3>

				<p class="project-link">
					<a href="https://www.koffeecup.net/" target="_blank" rel="noreferrer">
						www.koffeecup.net
					</a>
				</p>

				<p class="project-dates">
					<time datetime="2018-12">December 2018</time> &ndash;
					<time datetime="2019-02">February 2019</time>
				</p>
			</div>

			<p>
				Using <b>Vue</b> and the <b>MapBox API</b> created several interactive components for a realtime
				competition leaderboard ran by Redbull.
			</p>

			<p>
				Liaised with a remote team of frontend and backend developers helping integrate the
				different sections of a multi-language
				<b>PHP</b>-based website.
			</p>
		</li>
	</ol>

	<h2>External links</h2>

	<p>
		In honour of the old tradition that existed when I started building webpages, here is a list (in
		no particular order) of links of my friends and people whose work I admire online.
	</p>

	<ul class="external-links">
		<li>
			<a href="https://crom.ink/" target="_blank" rel="noreferrer">CROM</a>
		</li>

		<li>
			<a href="https://leoarcoverde.com/" target="_blank" rel="noreferrer">Leo Arcoverde</a>
		</li>

		<li>
			<a href="https://metaheavies.com/" target="_blank" rel="noreferrer">Gordon Candelin</a>
		</li>

		<li>
			<a href="https://greensock.com/" target="_blank" rel="noreferrer">Jack Doyle</a>
		</li>

		<li>
			<a href="https://www.motiontricks.com/" target="_blank" rel="noreferrer">Craig Roblewsky</a>
		</li>

		<li>
			<a href="https://www.cassie.codes/" target="_blank" rel="noreferrer">Cassie Evans</a>
		</li>

		<li>
			<a href="https://heydonworks.com/" target="_blank" rel="noreferrer">Heydon Pickering</a>
		</li>

		<li>
			<a href="https://www.sarasoueidan.com/" target="_blank" rel="noreferrer">Sara Soueidan</a>
		</li>

		<li>
			<a href="https://piccalil.li/" target="_blank" rel="noreferrer">Andy Bell</a>
		</li>

		<li>
			<a href="https://sarah.dev/" target="_blank" rel="noreferrer">Sarah Drasner</a>
		</li>

		<li>
			<a href="https://www.miriamsuzanne.com/" target="_blank" rel="noreferrer">Miriam Suzanne</a>
		</li>

		<li>
			<a href="https://jensimmons.com/" target="_blank" rel="noreferrer">Jen Simmons</a>
		</li>
	</ul>
</main>

<style>
	ul,
	ol {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.external-links {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem 0.5rem;
		justify-content: center;
	}

	.external-links > li {
		display: contents;
	}

	.external-links > li::before,
	.external-links > li:last-child::after {
		content: '•';
	}

	.projects {
		margin: 0 2rem;
		margin-inline: 1rem;
	}

	.project:not(:last-child) {
		margin-block-end: 2rem;
	}

	.project .heading {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1rem;
		align-items: baseline;
	}

	.project .heading * {
		margin: 0;
	}

	.project > p {
		margin-inline-start: 1rem;
	}

	.project .project-link,
	.project .project-dates {
		font-size: 0.8rem;
	}

	.project-link {
		flex-grow: 1;
	}
</style>
