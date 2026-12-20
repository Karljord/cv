import type { Handle } from '@sveltejs/kit/hooks';

/** Sets <html lang> in the prerendered pages. */
export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) =>
			html.replace('%lang%', event.route.id?.startsWith('/sv') ? 'sv' : 'en')
	});
