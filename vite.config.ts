import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, loadEnv } from 'vite';

// GitHub Pages serves the site from /cv. The deploy workflow sets BASE_PATH, locally it's the root.
const base = (loadEnv('production', '.', 'BASE_').BASE_PATH ?? '') as '' | `/${string}`;

export default defineConfig({
	plugins: [sveltekit({ adapter: adapter(), paths: { base } })]
});
