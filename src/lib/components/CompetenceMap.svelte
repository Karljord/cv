<script lang="ts">
	import { onMount } from 'svelte';
	import { areas, entries, skills, ui, type Area, type Lang, type SkillId } from '#lib/cv.ts';
	import { client, entriesFor } from '#lib/time.ts';
	import Net, { type NetEdge } from './Net.svelte';

	let {
		lang,
		portrait,
		paused,
		turn = $bindable(),
		onpick
	}: { lang: Lang; portrait?: string; paused: boolean; turn: number; onpick: (area: Area, skill: SkillId | null) => void } = $props();

	type Id = 'me' | Area | SkillId;
	type Spot = { id: Id; x: number; y: number };
	const spots = (o: Partial<Record<Id, [number, number]>>): Spot[] =>
		Object.entries(o).map(([id, [x, y]]) => ({ id: id as Id, x, y }));

	const wide = spots({
		me: [350, 245],
		integration: [185, 160], platform: [515, 160], code: [185, 335], leadership: [515, 335], ai: [350, 378],
		api: [110, 45], camel: [290, 62], mulesoft: [55, 135], gateway: [66, 212],
		kubernetes: [420, 62], openshift: [585, 45], gitops: [640, 125], elastic: [632, 205], ansible: [510, 238],
		java: [60, 300], go: [62, 385], sql: [135, 448], python: [275, 405],
		people: [640, 280], architecture: [618, 410], product: [430, 448]
	});
	// Kept well inside the edges, with the widest labels above and below the portrait.
	const narrow = spots({
		me: [175, 235],
		integration: [88, 135], platform: [262, 135], code: [84, 330], leadership: [262, 330], ai: [175, 330],
		api: [92, 25], camel: [74, 80], gateway: [68, 184], mulesoft: [60, 230],
		kubernetes: [258, 25], openshift: [278, 80], elastic: [281, 184], gitops: [286, 230], ansible: [188, 80],
		java: [58, 280], go: [50, 385], sql: [92, 440], python: [125, 385],
		people: [279, 282], architecture: [258, 440], product: [258, 385]
	});

	const areaOf = (id: Id) => skills.find((s) => s.id === id)?.area;
	const shown = wide.map((s) => s.id);

	let hot = $state<Id | null>(null);
	const hotArea = $derived(hot && (areaOf(hot) ?? hot));

	/** Left alone, the map brings one area at a time into focus. Paused or with reduced motion it shows everything. */
	const PACE = 5000; // milliseconds per area
	let still = $state(false);
	const showAll = $derived(paused || still);
	const focus = $derived(hot ? hotArea : showAll ? null : areas[turn].id);
	onMount(() => { still = matchMedia('(prefers-reduced-motion: reduce)').matches; });
	$effect(() => {
		if (hot || showAll) return;
		const next = (turn + 1) % areas.length;
		// The first area gets its full time after the start-up screen has faded.
		const wait = document.documentElement.classList.contains('intro') ? 3000 : 0;
		const timer = setTimeout(() => (turn = next), PACE + wait);
		return () => clearTimeout(timer);
	});
	/** Bring something into focus. The cycling later carries on from there. */
	function enter(id: Id) {
		hot = id;
		turn = Math.max(0, areas.findIndex((a) => a.id === (areaOf(id) ?? id)));
	}
	const leave = () => (hot = null);

	const edges = $derived.by((): NetEdge[] => {
		return shown.filter((id) => id !== 'me').map((id): NetEdge => {
			const area = areaOf(id);
			const on = focus === null || id === focus || (hot && hot !== hotArea ? id === hot : area === focus);
			return { from: area ?? 'me', to: id, state: !on ? 'dim' : focus ? 'lit' : undefined };
		});
	});

	const isQuiet = (id: Id) =>
		hot !== null && id !== 'me' && id !== hot && id !== hotArea && !(hot === hotArea && areaOf(id) === hot);

	/** Skills outside the area in focus rest as dots. */
	const folded = (id: Id) => focus !== null && areaOf(id) !== undefined && areaOf(id) !== focus;

	const label = (id: Id) => (skills.find((s) => s.id === id) ?? areas.find((a) => a.id === id))!.name[lang];

	const caption = $derived.by(() => {
		if (showAll && !hot) return ui.mapHint[lang];
		if (!hot || hot === hotArea) return '';
		const used = entriesFor(hot as SkillId);
		const n = used.length;
		const unit = lang === 'sv' ? (n === 1 ? 'roll' : 'roller') : n === 1 ? 'role' : 'roles';
		const latest = entries.find((e) => used.includes(e))!;
		return `${label(hot)}: ${n} ${unit}, ${ui.latest[lang]} ${client(latest, lang)}`;
	});
</script>

{#snippet spot({ id }: Spot)}
	{#if id === 'me'}
		{#if portrait}<img class="me" src={portrait} alt={ui.portrait[lang]} />{:else}<span class="me initials">LJ</span>{/if}
	{:else}
		<a
			href="#skills"
			class={[areaOf(id) ? 'skill mono' : 'hub', { quiet: isQuiet(id), folded: folded(id), hot: hot === id || (!hot && id === focus) }]}
			onpointerenter={() => enter(id)}
			onpointerleave={leave}
			onfocus={() => enter(id)}
			onblur={leave}
			onclick={() => onpick(areaOf(id) ?? (id as Area), areaOf(id) ? (id as SkillId) : null)}
		>{label(id)}</a>
	{/if}
{/snippet}

<div class="map no-print">
	<div class="sun"></div>
	<div class="wide"><Net w={700} h={480} nodes={wide} {edges} node={spot} /></div>
	<div class="narrow"><Net w={350} h={465} nodes={narrow} {edges} node={spot} /></div>
	<div class="caption">{#if caption}{#key caption}<p>{caption}</p>{/key}{/if}</div>
</div>

<style>
	.map { position: relative; }
	/* The sun comes up behind the portrait. */
	.sun { position: absolute; left: 50%; top: 48%; width: 19rem; aspect-ratio: 1; margin: -9.5rem; border-radius: 50%; background: #fbdfae; animation: sunrise 2.4s cubic-bezier(0.2, 0.7, 0.2, 1) backwards; }
	@keyframes sunrise { from { transform: translateY(18rem) scale(0.8); opacity: 0; } }
	.narrow { display: none; }
	.me { display: grid; place-items: center; width: 8.5rem; height: 8.5rem; border-radius: 50%; object-fit: cover; border: 4px solid var(--paper); background: var(--night); color: var(--on-night); font-size: 2.5rem; font-weight: 800; }
	a { position: relative; display: block; text-decoration: none; text-align: center; line-height: 1.2; border-radius: 6px; transition: opacity 0.5s, background 0.5s, color 0.5s, scale 0.5s; }
	a:hover { scale: 1.06; }
	.hub { background: var(--night); color: var(--on-night); font-weight: 700; font-size: 1.1rem; padding: 0.6rem 0.95rem; }
	.skill { background: var(--paper); font-weight: 600; font-size: 0.86rem; padding: 0.45rem 0.65rem; max-width: 11.5rem; }
	.hot { background: var(--spruce); color: #fff; }
	.quiet { opacity: 0.4; }
	.skill::before { content: ''; position: absolute; left: 50%; top: 50%; width: 1.75rem; height: 1.75rem; margin: -0.875rem; border-radius: 50%; background: radial-gradient(circle, #3f6a5d 0 4px, transparent 5px); opacity: 0; transition: opacity 0.5s; pointer-events: none; }
	/* Only the dot itself reacts, not the space where the label will be. */
	.folded { background: transparent; color: transparent; opacity: 1; pointer-events: none; }
	.folded::before { opacity: 0.75; pointer-events: auto; }
	.caption { margin-top: 0.5rem; min-height: 2.1rem; }
	p { width: fit-content; margin: 0 auto; padding: 0.3rem 0.8rem; border-radius: 6px; background: var(--paper); text-align: center; font-weight: 500; font-size: 0.95rem; animation: caption 0.6s ease-out; }
	@keyframes caption { from { opacity: 0; } }

	@media (max-width: 74rem) and (min-width: 48.01rem) {
		.map { width: 100%; max-width: 46rem; margin-inline: auto; }
	}
	@media (max-width: 48rem) {
		/* The map is centred on the screen, the river starts below it. */
		.map { margin-left: -0.75rem; }
		.wide { display: none; }
		.sun { width: 12rem; margin: -6rem; }
		.skill { max-width: 9rem; }
		.narrow { display: block; max-width: 26rem; margin-inline: auto; }
		.me { width: 5.75rem; height: 5.75rem; }
		.hub { font-size: 0.95rem; padding: 0.55rem 0.7rem; }
		.skill { font-size: 0.76rem; padding: 0.4rem 0.5rem; }
		/* Room for two lines, so a longer caption never moves the page. */
		.caption { margin-top: 1rem; min-height: 3.9rem; }
	}
</style>
