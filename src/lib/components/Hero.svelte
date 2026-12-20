<script lang="ts">
	import { resolve } from '$app/paths';
	import { entries, facts, person, ui, type Lang } from '#lib/cv.ts';
	import { client } from '#lib/time.ts';
	import { H, W, ridges } from '#lib/landscape.ts';

	let { lang }: { lang: Lang } = $props();

	// Optional: src/lib/assets/portrait.jpg (or .png/.webp). Without it the text stands alone.
	const portrait = Object.values(
		import.meta.glob<string>('../assets/portrait.*', { eager: true, query: '?url', import: 'default' })
	)[0];

	const current = entries.filter((e) => e.kind === 'assignment' && !e.end);
</script>

<header class="hero">
	<svg class="land no-print" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
		<defs>
			<radialGradient id="mist"><stop offset="0" stop-color="#f3f8f7" stop-opacity="0.75" /><stop offset="1" stop-color="#f3f8f7" stop-opacity="0" /></radialGradient>
		</defs>
		{#each ridges as r, i (r.fill)}
			<path class="rise" d={r.d} fill={r.fill} style:--i={i} />
			{#if i === 1 || i === 2}<ellipse class="mist" cx={i * 520} cy={125 + i * 50} rx="620" ry="42" fill="url(#mist)" />{/if}
		{/each}
	</svg>

	<div class="wrap">
		<nav class="no-print">
			<a data-sveltekit-reload href={lang === 'en' ? resolve('sv/') : resolve('/')} hreflang={lang === 'en' ? 'sv' : 'en'} lang={lang === 'en' ? 'sv' : 'en'}>
				{ui.switchLang[lang]}
			</a>
		</nav>

		<div class="top">
			<div class="who">
				<h1>{person.name}</h1>
				<p class="title">{person.title}<span>{person.approach}</span></p>
				<p class="pitch">{person.pitch[lang]}</p>
				<p class="now"><strong>{ui.now[lang]}:</strong> {current[0].role[lang]}, {client(current[0], lang)}. {person.place[lang]}.</p>
				<div class="actions no-print">
					<a class="button primary" href="mailto:{person.email}">{ui.email[lang]}</a>
					<button class="quiet" onclick={() => window.print()}>{ui.pdf[lang]}</button>
				</div>
				<p class="print-only mail">{person.email}</p>
			</div>
			{#if portrait}<div class="face"><img src={portrait} alt={ui.portrait[lang]} /></div>{/if}
		</div>
	</div>
</header>

<div class="facts">
	<ul class="wrap">
		{#each facts as f (f.value.en)}
			<li><strong>{f.value[lang]}</strong><span>{f.label[lang]}</span></li>
		{/each}
	</ul>
</div>

<style>
	.hero { position: relative; background: radial-gradient(44rem 30rem at 72% 78%, rgb(250 196 128 / 0.85), transparent 72%), radial-gradient(50rem 26rem at 8% 88%, rgb(244 220 190 / 0.9), transparent 75%), linear-gradient(#86acb4, #b4cecd 45%, #e6d6bd 78%); padding-bottom: clamp(8rem, 13vw, 12rem); overflow: clip; }
	.land { position: absolute; inset: auto 0 -1px; width: 100%; height: clamp(10rem, 17.5vw, 17rem); display: block; overflow: visible; }
	.rise { animation: lift 1.2s cubic-bezier(0.2, 0.7, 0.2, 1) backwards; animation-delay: calc(var(--i) * 110ms); }

	nav { display: flex; justify-content: flex-end; padding-block: 0.6rem; }
	nav a { padding: 0.6rem 0; font-weight: 600; text-underline-offset: 0.25em; }

	.top { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 2rem 4rem; align-items: center; padding-top: 1.5rem; }
	.who { animation: enter 0.6s ease-out backwards; }
	h1 { font-size: clamp(2.6rem, 6vw, 4.75rem); font-weight: 800; letter-spacing: -0.035em; line-height: 0.98; }
	.title { font-size: clamp(1.15rem, 2vw, 1.4rem); font-weight: 600; margin-top: 1rem; line-height: 1.3; }
	.title span { display: block; color: var(--ink-soft); font-weight: 500; }
	.pitch { margin-top: 1.6rem; max-width: 34rem; font-size: clamp(1.2rem, 2vw, 1.4rem); line-height: 1.4; font-weight: 500; }
	.now { margin-top: 1rem; max-width: 36rem; }
	.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 1.5rem; margin-top: 1.75rem; }
	.quiet { border: 0; background: none; padding: 0.6rem 0; min-height: 2.75rem; font-weight: 600; text-decoration: underline; text-underline-offset: 0.25em; }

	/* The sun comes up behind the portrait. */
	.face { position: relative; padding: 3rem; }
	.face::before { content: ''; position: absolute; inset: 0; border-radius: 50%; background: #fbdfae; animation: sunrise 2.2s cubic-bezier(0.2, 0.7, 0.2, 1) backwards; }
	img { position: relative; display: block; width: 18rem; height: 18rem; border-radius: 50%; object-fit: cover; border: 5px solid var(--paper); }

	.facts { background: var(--night); color: var(--on-night); padding-block: 1.5rem clamp(2rem, 3vw, 2.5rem); }
	.facts ul { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem 3.5rem; }
	.facts strong { display: block; font-size: 1.3rem; font-weight: 700; line-height: 1.2; letter-spacing: -0.01em; }
	.facts span { display: block; margin-top: 0.4rem; line-height: 1.45; color: var(--on-night-soft); }

	@keyframes lift { from { transform: translateY(90px); } }
	@keyframes sunrise { from { transform: translateY(14rem) scale(0.8); opacity: 0; } }
	@keyframes enter { from { opacity: 0; translate: 0 16px; } }

	@media (max-width: 60rem) { .face { padding: 2rem; } img { width: 13rem; height: 13rem; } .top { column-gap: 2rem; } }
	@media (max-width: 48rem) {
		.top { grid-template-columns: 1fr; padding-top: 0; gap: 1rem; }
		.face { grid-row: 1; justify-self: start; padding: 1rem; margin-left: -0.5rem; }
		img { width: 7.5rem; height: 7.5rem; border-width: 4px; }
		.facts ul { grid-template-columns: 1fr; }
	}

	@media print {
		.hero { background: none; padding-bottom: 1rem; }
		.top { grid-template-columns: 1fr 9rem; padding-top: 0; }
		.face { padding: 0; }
		.face::before { display: none; }
		img { width: 9rem; height: 9rem; border: 0; }
		.pitch { font-size: 1.1rem; margin-top: 0.8rem; }
		.now { margin-top: 0.5rem; }
		.mail { margin-top: 0.75rem; font-weight: 600; }
		.facts { background: none; color: var(--ink); padding-block: 1rem; border-block: 1px solid var(--line); }
		.facts ul { grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
		.facts span { color: var(--ink-soft); }
	}
</style>
