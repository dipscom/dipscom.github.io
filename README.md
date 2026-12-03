# pedrotavares.com

Personal website of Pedro Tavares, frontend developer.

The site is built with [SvelteKit](https://svelte.dev/docs/kit) and [`@sveltejs/adapter-static`](https://svelte.dev/docs/kit/adapter-static). Every page is prerendered to plain HTML and CSS, and no JavaScript is shipped to the browser (`csr = false`). The page options live in [`src/routes/+layout.ts`](src/routes/+layout.ts).

## Routes

| URL               | Source                                   | Built file            |
| ----------------- | ---------------------------------------- | --------------------- |
| `/`               | `src/routes/+page.svelte`                | `index.html`          |
| `/projects`       | `src/routes/projects/+page.svelte`       | `projects.html`       |
| `/bookmarks`      | `src/routes/bookmarks/+page.svelte`      | `bookmarks.html`      |
| `/notes`          | `src/routes/notes/+page.svelte`          | `notes.html`          |
| `/style-guide`    | `src/routes/style-guide/+page.svelte`    | `style-guide.html`    |
| `/contact`        | `src/routes/contact/+page.svelte`        | `contact.html`        |
| `/contact/thanks` | `src/routes/contact/thanks/+page.svelte` | `contact/thanks.html` |
| `/contact/error`  | `src/routes/contact/error/+page.svelte`  | `contact/error.html`  |

URLs have no trailing slash (`trailingSlash = 'never'`), so each route is written as `<name>.html`.

## Styles

- Shared base styles and the `.page` wrapper are in the root layout, [`src/routes/+layout.svelte`](src/routes/+layout.svelte).
- Page-specific styles are scoped inside each `+page.svelte`.
- The style guide's CSS is global and overrides the root defaults. Because there's no client-side navigation, it is only ever loaded on that page.
- Self-hosted fonts are in `src/lib/assets/fonts/`, and their `@font-face` rules are in [`src/lib/assets/fonts.css`](src/lib/assets/fonts.css).

## Contact form

The form on `/contact` posts to `/api/contact`. That endpoint isn't a SvelteKit route: it is handled by the Cloudflare Worker in [`src/worker.js`](src/worker.js), which sends the message through Lettermint and redirects to `/contact/thanks` or `/contact/error`. Submitting the form doesn't work under `npm run dev` or `npm run preview`.

Deployment notes are still to come.

## Development

```sh
npm install
npm run dev        # dev server
npm run build      # prerender the site into build/
npm run preview    # serve the contents of build/
npm run check      # svelte-check (type-check)
npm run lint       # prettier --check + eslint
npm run format     # prettier --write
```
