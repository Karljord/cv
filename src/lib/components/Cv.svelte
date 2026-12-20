<script lang="ts">
	import { entries, extras, person, ui, type Lang, type SkillId } from '#lib/cv.ts';
	import type { PanelId } from '#lib/panels.ts';
	import { tick } from 'svelte';
	import Intro from './Intro.svelte';
	import River from './River.svelte';
	import Hero from './Hero.svelte';
	import Skills from './Skills.svelte';
	import Timeline from './Timeline.svelte';

	let { lang }: { lang: Lang } = $props();

	let selected = $state<SkillId | null>(null);
	let panel = $state<PanelId>('integration');
	let paused = $state(false);
	let open = $state<string | null>(entries[0].id);

	let jumping = $state(false);

	/** Opens a timeline entry and goes to it, skipping the row animation so the target doesn't move. */
	async function goTo(id: string) {
		jumping = true;
		open = id;
		await tick();
		const row = document.getElementById(id);
		row?.scrollIntoView();
		row?.querySelector('button')?.focus({ preventScroll: true });
		requestAnimationFrame(() => (jumping = false));
	}

	const title = $derived(`${person.name}, ${person.title} | ${person.approach}`);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content="{person.focus[lang]}. {person.pitch[lang]}" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={person.pitch[lang]} />
</svelte:head>

<Intro />
<a class="skip no-print" href="#skills">{ui.skip[lang]}</a>
<div class={['page', { paused, jumping }]}>
<Hero
	{lang}
	bind:paused
	onpick={(area, skill) => {
		panel = area;
		selected = skill;
	}}
/>
<main>
	<Skills {lang} bind:panel {selected} onselect={(id) => (selected = id)} onopen={goTo} />
	<Timeline {lang} {selected} onclear={() => (selected = null)} bind:open />

	<section class="section">
		<div class="wrap">
			<h2 data-station>{ui.more[lang]}</h2>
			<dl>
				{#each extras as x (x.title.en)}
					<div><dt>{x.title[lang]}</dt><dd>{x.body[lang]}</dd></div>
				{/each}
			</dl>
		</div>
	</section>
</main>
<footer class="no-print">
	<div class="wrap">
		<h2 data-station>{ui.contact[lang]}</h2>
		<a href="mailto:{person.email}">{person.email}</a>
	</div>
</footer>
<River />
</div>

<style>
	.page { position: relative; }
	.paused :global(.loop) { animation-play-state: paused; }
	.jumping :global(.detail) { transition: none !important; }
	.skip { position: absolute; left: -999px; z-index: 5; background: var(--paper); padding: 0.75rem 1rem; }
	.skip:focus { left: 1rem; top: 1rem; }
	dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem 3rem; margin: 2rem 0 0; }
	dt { font-weight: 700; font-size: 1.15rem; }
	dd { margin: 0.35rem 0 0; color: var(--ink-soft); }
	footer { background: var(--night); color: var(--on-night); padding-block: clamp(3rem, 7vw, 5rem); }
	footer h2 { font-size: clamp(1.75rem, 4vw, 2.5rem); }
	footer a { display: inline-block; margin-top: 0.75rem; font-size: clamp(1.1rem, 3vw, 1.5rem); text-underline-offset: 0.25em; }
	@media (max-width: 48rem) { dl { grid-template-columns: 1fr; } }
	@media print { dl { margin-top: 1rem; } section { break-inside: avoid; } }
</style>
