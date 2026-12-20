<script lang="ts">
	import { resolve } from '$app/paths';
	import { entries, facts, person, ui, type Area, type Lang, type SkillId } from '#lib/cv.ts';
	import { systems } from '#lib/panels.ts';
	import { client } from '#lib/time.ts';
	import { H, W, ridges } from '#lib/landscape.ts';
	import Roll from './Roll.svelte';
	import CompetenceMap from './CompetenceMap.svelte';

	let {
		lang,
		paused = $bindable(),
		onpick
	}: { lang: Lang; paused: boolean; onpick: (area: Area, skill: SkillId | null) => void } = $props();

	// Optional: src/lib/assets/portrait.jpg (or .png/.webp). Without it the map shows initials.
	const portrait = Object.values(
		import.meta.glob<string>('../assets/portrait.*', { eager: true, query: '?url', import: 'default' })
	)[0];

	const named = $derived(systems.flatMap((g) => g.items.slice(0, g.lead ?? 0).map((s) => (typeof s === 'string' ? s : s[lang]))));

	const current = entries.filter((e) => e.kind === 'assignment' && !e.end);

	/** The area in focus, shared by the rolling sentence and the map. */
	let turn = $state(0);

	/** Pointer position, -1 to 1, drives the parallax between ridges. */
	let drift = $state(0);
	const move = (e: PointerEvent) => {
		if (!paused && e.pointerType === 'mouse') drift = (e.clientX / window.innerWidth) * 2 - 1;
	};
</script>

<svelte:window onpointermove={move} />

<header class="hero" style:--drift={drift}>
	<svg class="land no-print" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
		<defs>
			<radialGradient id="mist"><stop offset="0" stop-color="#f3f8f7" stop-opacity="0.75" /><stop offset="1" stop-color="#f3f8f7" stop-opacity="0" /></radialGradient>
		</defs>
		{#each ridges as r, i (r.fill)}
			<g class="layer" style:--depth={i}><path class="rise" d={r.d} fill={r.fill} style:--i={i} /></g>
			{#if i === 1 || i === 2}<ellipse class="mist loop" cx={i * 520} cy={125 + i * 50} rx="620" ry="42" fill="url(#mist)" style:--i={i} />{/if}
		{/each}
	</svg>

	<div class="wrap">
		<nav class="no-print">
			<button class="motion" onclick={() => (paused = !paused)}>{(paused ? ui.play : ui.pause)[lang]}</button>
			<a data-sveltekit-reload href={lang === 'en' ? resolve('sv/') : resolve('/')} hreflang={lang === 'en' ? 'sv' : 'en'} lang={lang === 'en' ? 'sv' : 'en'}>
				{ui.switchLang[lang]}
			</a>
		</nav>

		<div class="top">
			<div class="who">
				<h1>{person.name}</h1>
				<p class="title">{person.title}<span>{person.approach}</span></p>
				<Roll {lang} {turn} />
				<p class="focus print-only">{person.focus[lang]}</p>
				<p class="pitch print-only">{person.pitch[lang]}</p>
				<p class="now"><strong>{ui.now[lang]}:</strong> {current[0].role[lang]}, {client(current[0], lang)}. {person.place[lang]}.</p>
				<p class="now print-only"><strong>{ui.next[lang]}:</strong> {person.next[lang]}</p>
				<div class="actions no-print">
					<a class="button primary" href="mailto:{person.email}">{ui.email[lang]}</a>
					<button class="button" onclick={() => window.print()}>{ui.pdf[lang]}</button>
				</div>
				<p class="print-only mail">{person.email}</p>
			</div>
			<CompetenceMap {lang} {portrait} {paused} bind:turn {onpick} />
			{#if portrait}<img class="print-only" src={portrait} alt="" />{/if}
		</div>
	</div>
</header>

<div class="facts">
	<div class="wrap named no-print">
		<p>{ui.connected[lang]}</p>
		<ul class="mono">{#each named as s, i (s)}<li style:--i={i}>{s}</li>{/each}<li class="more" style:--i={named.length}>{ui.andMore[lang]}</li></ul>
	</div>
	<ul class="wrap grid">
		{#each facts as f, i (f.value.en)}
			<li style:--i={i}><strong>{f.value[lang]}</strong><span>{f.label[lang]}</span></li>
		{/each}
	</ul>
</div>

<style>
	.hero { position: relative; background: radial-gradient(44rem 30rem at 66% 78%, rgb(250 196 128 / 0.85), transparent 72%), radial-gradient(50rem 26rem at 8% 88%, rgb(244 220 190 / 0.9), transparent 75%), linear-gradient(#86acb4, #b4cecd 45%, #e6d6bd 78%); padding-bottom: clamp(5rem, 7vw, 6.25rem); overflow: clip; }
	.land { position: absolute; inset: auto 0 -1px; width: 100%; height: clamp(10rem, 17.5vw, 17rem); display: block; overflow: visible; }
	/* Scaled up a little so the edges never show while the ridges drift. */
	.layer { transform: translateX(calc(var(--drift) * var(--depth) * -9px)) scaleX(1.06); transform-origin: 50% 100%; transition: transform 0.6s ease-out; }
	.rise { animation: lift 1.2s cubic-bezier(0.2, 0.7, 0.2, 1) backwards; animation-delay: calc(var(--i) * 110ms); }
	.mist { animation: mist calc(24s + var(--i) * 8s) ease-in-out infinite alternate; }

	nav { display: flex; justify-content: flex-end; align-items: center; gap: 1.75rem; padding-block: 0.6rem; }
	nav a, .motion { padding: 0.6rem 0; font-weight: 600; text-decoration: underline; text-underline-offset: 0.25em; }
	.motion { border: 0; background: none; font-weight: 500; color: var(--ink-soft); }
	@media (prefers-reduced-motion: reduce) { .motion { display: none; } }

	.top { display: grid; grid-template-columns: minmax(0, 27rem) minmax(0, 1fr); gap: 2rem 2.5rem; align-items: center; }
	.who > * { animation: enter 0.6s ease-out backwards; }
	.who > :nth-child(2) { animation-delay: 80ms; }
	.who > :nth-child(3) { animation-delay: 140ms; }
	.who > :nth-child(n + 4) { animation-delay: 200ms; }
	h1 { font-size: clamp(2.6rem, 6vw, 4.4rem); font-weight: 800; letter-spacing: -0.035em; line-height: 0.98; }
	.title { font-size: clamp(1.15rem, 2vw, 1.35rem); font-weight: 600; margin-top: 1rem; line-height: 1.3; }
	.title span { display: block; color: var(--ink-soft); font-weight: 500; }
	.focus { margin-top: 0.5rem; font-size: 1.1rem; font-weight: 500; }
	.pitch { margin-top: 0.8rem; font-size: 1.1rem; }
	.now { margin-top: 0.4rem; line-height: 1.45; }
	.actions { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.1rem; }
	.actions .button:not(.primary) { background: rgb(244 247 245 / 0.9); }

	.facts { position: relative; background: var(--night); color: var(--on-night); padding-block: 0.25rem clamp(1.75rem, 3vw, 2.25rem); }
	.facts .grid { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem 2rem; }
	.facts .grid li { animation: enter 0.6s ease-out backwards; animation-delay: calc(0.5s + var(--i) * 110ms); }
	/* Named systems, one quiet line above the proof points. */
	.named { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.35rem 1.5rem; padding-bottom: 0.9rem; margin-bottom: 1.1rem; border-bottom: 1px solid rgb(170 195 184 / 0.3); }
	.named p { color: var(--on-night-soft); font-size: 0.95rem; }
	.named ul { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 0.35rem 1.35rem; }
	.named li { font-size: 0.95rem; font-weight: 600; animation: enter 0.5s ease-out backwards; animation-delay: calc(0.4s + var(--i) * 70ms); }
	.named .more { font-weight: 400; color: var(--on-night-soft); }
	.facts strong { display: block; font-size: 1.2rem; font-weight: 700; line-height: 1.2; letter-spacing: -0.01em; }
	.facts span { display: block; margin-top: 0.4rem; font-size: 0.95rem; line-height: 1.45; color: var(--on-night-soft); }

	@keyframes lift { from { transform: translateY(90px); } }
	@keyframes mist { from { transform: translateX(-160px); } to { transform: translateX(220px); } }
	@keyframes enter { from { opacity: 0; translate: 0 16px; } }

	@media (max-width: 74rem) { .top { grid-template-columns: 1fr; } .who { max-width: 38rem; } }
	@media (max-width: 60rem) { .facts .grid { grid-template-columns: 1fr 1fr; } }
	@media (max-width: 34rem) { .facts .grid { grid-template-columns: 1fr; } }

	@media print {
		.hero { background: none; padding-bottom: 1rem; }
		.top { grid-template-columns: 1fr 9rem; }
		.top > img { width: 9rem; height: 9rem; border-radius: 50%; object-fit: cover; }
		.mail { margin-top: 0.75rem; font-weight: 600; }
		.facts { background: none; color: var(--ink); padding-block: 1rem; border-block: 1px solid var(--line); }
		.facts .grid { grid-template-columns: repeat(4, 1fr); }
		.facts span { color: var(--ink-soft); }
	}
</style>
