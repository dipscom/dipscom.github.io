import { defineEnvVars } from '@sveltejs/kit/env';

// Secrets for the contact form (src/routes/api/contact/+server.ts).
// In production they are Worker secrets set in the Cloudflare dashboard;
// locally they come from .dev.vars. They are optional so the build (which has
// no secrets) succeeds; the endpoint reports an error if they are missing.
const optional = (value: string | undefined) => value;

export const variables = defineEnvVars({
	LETTERMINT_TOKEN: {
		description: 'Lettermint API token used to send contact form emails',
		schema: optional
	},
	CONTACT_TO: {
		description: 'Address that receives contact form messages',
		schema: optional
	}
});
