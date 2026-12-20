<script lang="ts">
	import { person } from '#lib/cv.ts';
</script>

<!-- Shown while <html> has the class `intro`, which the script in app.html sets and removes. -->
<div class="start no-print" aria-hidden="true">
	<div class="words">
		<p class="name">{person.name}</p>
		<p class="title">{person.title}</p>
	</div>
	<svg viewBox="0 0 1600 200" preserveAspectRatio="none">
		<path d="M0 60C220 20 380 150 640 120S1010 30 1220 80S1480 150 1600 110" pathLength="1" />
	</svg>
</div>

<style>
	.start { position: fixed; inset: 0; z-index: 10; display: grid; place-content: center; background: var(--night); color: var(--on-night); text-align: center; opacity: 0; visibility: hidden; transition: opacity 1s 0.3s ease-in-out, visibility 1.3s; }
	/* The words leave first, so they never lie on top of the page's own text. */
	.words, svg { opacity: 0; transition: opacity 0.4s ease-out; }
	:global(html.intro) :is(.words, svg) { opacity: 1; }
	:global(html.intro) .start { opacity: 1; visibility: visible; transition: none; }
	.words { padding: 0 1.25rem 6rem; }
	.name { font-size: clamp(2.4rem, 7vw, 5rem); font-weight: 800; letter-spacing: -0.035em; line-height: 1; animation: up 1s 0.15s cubic-bezier(0.2, 0.7, 0.2, 1) backwards; }
	.title { margin-top: 0.9rem; font-size: clamp(1.1rem, 2.4vw, 1.5rem); color: #86d3b4; animation: up 1s 0.5s cubic-bezier(0.2, 0.7, 0.2, 1) backwards; }
	svg { position: absolute; left: 0; top: 50%; width: 100%; height: 9rem; }
	path { fill: none; stroke: #62b8a0; stroke-width: 2.5; stroke-linecap: round; vector-effect: non-scaling-stroke; stroke-dasharray: 1; animation: draw 1.9s 0.1s cubic-bezier(0.45, 0, 0.3, 1) backwards; }
	@keyframes up { from { opacity: 0; translate: 0 14px; } }
	@keyframes draw { from { stroke-dashoffset: 1; } }
</style>
