import { redirect } from '@sveltejs/kit';
import { CONTACT_TO, LETTERMINT_TOKEN } from '$app/env/private';
import type { RequestHandler } from './$types';

// Runs on the Worker; every other route is prerendered.
export const prerender = false;

const LETTERMINT_URL = 'https://api.lettermint.co/v1/send';
const FROM = 'Website contact form <website@mail.pedrotavares.com>';

const LIMITS = { email: 254, message: 5000 };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const THANKS = '/contact/thanks';
const ERROR = '/contact/error';

export const POST: RequestHandler = async ({ request }) => {
	let form: FormData;
	try {
		form = await request.formData();
	} catch {
		redirect(303, ERROR);
	}

	// Honeypot: humans never see this field, bots tend to fill it in.
	// Pretend it worked so bots get no signal.
	if (field(form, 'company') !== '') {
		redirect(303, THANKS);
	}

	const email = field(form, 'email');
	const message = field(form, 'message');

	const valid =
		email.length <= LIMITS.email &&
		EMAIL_PATTERN.test(email) &&
		message.length > 0 &&
		message.length <= LIMITS.message;

	if (!valid) {
		redirect(303, ERROR);
	}

	if (!LETTERMINT_TOKEN || !CONTACT_TO) {
		console.error('Missing LETTERMINT_TOKEN or CONTACT_TO secret');
		redirect(303, ERROR);
	}

	// redirect() throws, so it must stay outside the try/catch.
	let sent = false;
	try {
		const response = await fetch(LETTERMINT_URL, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				'x-lettermint-token': LETTERMINT_TOKEN
			},
			body: JSON.stringify({
				from: FROM,
				to: [CONTACT_TO],
				reply_to: [email],
				subject: `Contact form: ${email}`,
				text: `From: ${email}\n\n${message}`
			})
		});

		if (response.ok) {
			sent = true;
		} else {
			console.error('Lettermint error', response.status, await response.text());
		}
	} catch (err) {
		console.error('Lettermint request failed', err);
	}

	redirect(303, sent ? THANKS : ERROR);
};

function field(form: FormData, key: string): string {
	const value = form.get(key);
	return typeof value === 'string' ? value.trim() : '';
}
