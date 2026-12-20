import type { Handle } from '@sveltejs/kit/hooks';

/** Sets <html lang> in the prerendered pages. */
export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) =>
			html.replace('%lang%', /\/sv\/?$/.test(event.url.pathname) ? 'sv' : 'en')
	});
