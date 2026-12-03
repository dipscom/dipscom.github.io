# pedrotavares.com

Personal website of Pedro Tavares, frontend developer.

The site is built with [SvelteKit](https://svelte.dev/docs/kit) and deployed as the Cloudflare Worker `personal-website` with [`@sveltejs/adapter-cloudflare`](https://svelte.dev/docs/kit/adapter-cloudflare). Every page is prerendered to plain HTML and CSS, and no JavaScript is shipped to the browser (`csr = false`). Only the contact endpoint runs on the Worker. The page options live in [`src/routes/+layout.ts`](src/routes/+layout.ts).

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

The form on `/contact` posts to `/api/contact`, a SvelteKit endpoint in [`src/routes/api/contact/+server.ts`](src/routes/api/contact/+server.ts) and the only route that isn't prerendered. It checks a honeypot field and validates the input, then sends the message through Lettermint and redirects to `/contact/thanks` or `/contact/error`. In production builds, SvelteKit rejects cross-site form posts with a 403.

It needs two secrets, declared in [`src/env.ts`](src/env.ts) and read via `$app/env/private`:

- `LETTERMINT_TOKEN`: the Lettermint API token
- `CONTACT_TO`: the address that receives messages

In production these are Worker secrets, set in the Cloudflare dashboard. Locally, put them in a `.dev.vars` file (git-ignored):

```sh
LETTERMINT_TOKEN=...
CONTACT_TO=...
```

A fake token is enough to test the form locally: valid submissions then redirect to `/contact/error` and log Lettermint's 401, and no mail is sent.

## Deployment

Cloudflare Workers Builds deploys the Worker `personal-website` on every push to `main`:

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`

[`wrangler.jsonc`](wrangler.jsonc) only holds the Worker's name, compatibility date and logging. The adapter generates the Worker entry and the assets configuration in `.svelte-kit/cloudflare/`, and `wrangler deploy` picks them up from there. To roll back, use Workers & Pages → `personal-website` → Deployments.

DNS for `pedrotavares.com` is on Cloudflare. Its MX and SPF records belong to Google Workspace and must not be changed.

## Development

```sh
npm install
npm run dev        # dev server (contact form works, using .dev.vars)
npm run build      # build the Worker and prerendered pages into .svelte-kit/cloudflare/
npx wrangler dev   # after a build: run the real Worker locally
npm run check      # svelte-check (type-check)
npm run lint       # prettier --check + eslint
npm run format     # prettier --write
```
