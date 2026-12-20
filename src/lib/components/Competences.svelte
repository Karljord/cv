<script lang="ts">
	import { resolve } from '$app/paths';
	import { tick } from 'svelte';
	import { areas, person, skills, ui, type Area, type Lang, type SkillId, type Text } from '#lib/cv.ts';
	import { systems } from '#lib/diagram.ts';
	import { entriesFor, formatPeriod } from '#lib/time.ts';
	import portrait from '../assets/portrait.jpg';
	import Net from './Net.svelte';

	/** The second page: all skills as a map, and where each one was used. */
	let { lang }: { lang: Lang } = $props();

	type Id = 'me' | Area | SkillId;
	type Spot = { id: Id; x: number; y: number };
	const spots = (o: Record<Id, [number, number]>): Spot[] => Object.entries(o).map(([id, [x, y]]) => ({ id: id as Id, x, y }));

	const wide = spots({
		me: [500, 245],
		integration: [290, 150], platform: [710, 150], code: [290, 355], leadership: [710, 355], ai: [500, 430],
		mulesoft: [85, 65], api: [235, 45], camel: [400, 45], gateway: [75, 130], messaging: [105, 198], security: [105, 270],
		kubernetes: [600, 45], openshift: [755, 45], cicd: [900, 60], gitops: [930, 115], linux: [915, 170], ansible: [925, 225], elastic: [890, 280],
		java: [100, 345], go: [85, 400], sql: [150, 460], python: [320, 460],
		people: [890, 345], architecture: [895, 410], product: [725, 460]
	});
	const narrow = spots({
		me: [175, 310],
		integration: [88, 192], platform: [262, 192], code: [80, 450], ai: [175, 408], leadership: [262, 450],
		api: [92, 25], messaging: [92, 78], security: [92, 131], camel: [72, 245], gateway: [66, 295], mulesoft: [60, 345],
		kubernetes: [258, 25], openshift: [258, 78], cicd: [212, 131], gitops: [288, 131], elastic: [281, 245], ansible: [290, 295], linux: [283, 345],
		java: [55, 396], go: [50, 505], python: [125, 505], sql: [92, 560],
		people: [286, 396], product: [258, 505], architecture: [258, 560]
	});

	let selected = $state<SkillId | null>(null);
	let used = $state<HTMLElement>();

	const areaOf = (id: Id) => skills.find((s) => s.id === id)?.area;
	const label = (id: Id) => (skills.find((s) => s.id === id) ?? areas.find((a) => a.id === id))!.name[lang];
	const edges = $derived(
		wide.filter((s) => s.id !== 'me').map(({ id }) => ({ from: areaOf(id) ?? 'me', to: id, lit: selected !== null && (id === selected || id === areaOf(selected)) }))
	);

	/** On a phone the answer is below the map, so bring it into view. */
	async function pick(id: SkillId) {
		selected = id;
		await tick();
		used?.scrollIntoView({ block: 'nearest' });
	}

	const text = (t: Text | string) => (typeof t === 'string' ? t : t[lang]);
	const home = $derived(resolve(lang === 'sv' ? 'sv/' : '/'));
</script>

<svelte:head>
	<title>{ui.mapTitle[lang]} | {person.name}</title>
	<meta name="description" content="{person.focus[lang]}." />
</svelte:head>

{#snippet spot({ id }: Spot)}
	{#if id === 'me'}
		<img src={portrait} alt={ui.portrait[lang]} />
	{:else if areaOf(id)}
		<button class="skill mono" aria-pressed={id === selected} aria-controls="used" onclick={() => pick(id as SkillId)}>{label(id)}</button>
	{:else}
		<span class="hub">{label(id)}</span>
	{/if}
{/snippet}

<main>
	<div class="wrap">
		<nav>
			<a href={home}>{ui.back[lang]}</a>
			<a data-sveltekit-reload href={resolve(lang === 'sv' ? 'skills/' : 'sv/skills/')} hreflang={lang === 'en' ? 'sv' : 'en'} lang={lang === 'en' ? 'sv' : 'en'}>{ui.switchLang[lang]}</a>
		</nav>

		<h1>{ui.mapTitle[lang]}</h1>
		<p class="lead">{ui.mapIntro[lang]}</p>

		<div class="wide"><Net w={1000} h={490} nodes={wide} {edges} node={spot} /></div>
		<div class="narrow"><Net w={350} h={590} nodes={narrow} {edges} node={spot} /></div>

		<div id="used" aria-live="polite" bind:this={used}>
			{#if selected}
				<h2>{label(selected)}</h2>
				<p>{ui.usedIn[lang]}:</p>
				<ul>
					{#each entriesFor(selected) as e (e.id)}
						<li>
							<a href="{home}#{e.id}">{e.role[lang]}</a>
							<span>{e.org[lang]}</span>
							<span class="mono">{formatPeriod(e, lang)}</span>
						</li>
					{/each}
				</ul>
			{/if}
		</div>

		<h2 class="systems">{ui.systems[lang]}</h2>
		<dl>
			{#each systems as g (g.name.en)}
				<div><dt>{g.name[lang]}</dt><dd class="mono">{g.items.map(text).join(', ')}</dd></div>
			{/each}
		</dl>
	</div>
</main>

<style>
	main {
		--ink: #eaf2ee; --ink-soft: #b5cdc2; --line: #41705f; --paper: #17463a; --mist: #103a2f;
		--spruce: #86d3b4; --copper: #f2a65e; --link: #41705f; --lit: #f2a65e;
		min-height: 100dvh; padding-bottom: clamp(3.5rem, 8vw, 6rem); color: var(--ink); background: var(--mist);
	}
	nav { display: flex; justify-content: space-between; gap: 1rem; padding-block: 0.6rem; }
	nav a { padding: 0.6rem 0; font-weight: 600; text-underline-offset: 0.25em; }
	h1 { margin-top: clamp(1rem, 2.5vw, 1.75rem); font-size: clamp(1.9rem, 4.5vw, 3rem); font-weight: 800; letter-spacing: -0.03em; }
	.lead { margin: 0.6rem 0 1.75rem; font-size: 1.1rem; color: var(--ink-soft); }

	.narrow { display: none; }
	img { display: block; width: 8.5rem; height: 8.5rem; border-radius: 50%; object-fit: cover; border: 4px solid #fbdfae; }
	.hub { display: block; padding: 0.6rem 0.95rem; border: 1.5px solid var(--spruce); border-radius: 6px; background: var(--night); font-size: 1.1rem; font-weight: 700; line-height: 1.2; }
	.skill { display: block; max-width: 11.5rem; min-height: 2.4rem; padding: 0.4rem 0.7rem; border: 1.5px solid transparent; border-radius: 6px; background: var(--paper); font-size: 0.88rem; font-weight: 600; line-height: 1.2; transition: background 0.2s, color 0.2s; }
	.skill:hover { border-color: var(--copper); }
	.skill[aria-pressed='true'] { background: var(--copper); color: var(--night); }

	/* Reserved height, so the list below doesn't jump when the first skill is selected. */
	#used { min-height: 11rem; margin-top: 2rem; scroll-margin-block: 1.5rem; }
	h2 { font-size: 1.45rem; font-weight: 700; }
	#used p { margin-top: 0.25rem; color: var(--ink-soft); }
	ul { list-style: none; padding: 0; margin-top: 1rem; display: grid; grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr)); gap: 1.25rem 2rem; }
	li { padding-top: 0.6rem; border-top: 2px solid var(--copper); line-height: 1.4; }
	li a { font-weight: 650; text-underline-offset: 0.2em; }
	li span { display: block; font-size: 0.95rem; color: var(--ink-soft); }

	.systems { margin-top: 2.5rem; padding-top: 2rem; border-top: 1px solid var(--line); }
	dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.75rem 2.5rem; margin: 1.5rem 0 0; }
	dt { font-weight: 600; }
	dd { margin: 0.3rem 0 0; font-size: 0.9rem; color: var(--ink-soft); }

	@media (max-width: 68rem) and (min-width: 56.01rem) { .skill { font-size: 0.76rem; padding-inline: 0.5rem; max-width: 9.5rem; } .hub { font-size: 1rem; } img { width: 7rem; height: 7rem; } }
	@media (max-width: 60rem) { dl { grid-template-columns: 1fr 1fr; } }
	@media (max-width: 56rem) {
		.wide { display: none; }
		.narrow { display: block; max-width: 26rem; margin-inline: auto; }
		img { width: 5.75rem; height: 5.75rem; }
		.hub { font-size: 0.95rem; padding: 0.5rem 0.7rem; }
		.skill { max-width: 9rem; font-size: 0.76rem; padding: 0.35rem 0.5rem; }
		#used { min-height: 0; }
	}
	@media (max-width: 34rem) { dl { grid-template-columns: 1fr; } }
	@media (max-width: 24rem) { img { width: 4.75rem; height: 4.75rem; } .hub { font-size: 0.85rem; padding-inline: 0.55rem; } .skill { font-size: 0.72rem; padding-inline: 0.4rem; } }
</style>
