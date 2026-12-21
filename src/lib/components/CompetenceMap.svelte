<script lang="ts">
	import { areas, entries, skills, ui, type Area, type Lang, type SkillId } from '#lib/cv.ts';
	import { client, entriesFor } from '#lib/time.ts';
	import Net from './Net.svelte';

	/** The portrait. Pointing at it or tapping it opens the competence map around it. */
	let {
		lang,
		portrait,
		onopen,
		open = $bindable()
	}: { lang: Lang; portrait: string; onopen: (entryId: string) => void; open: boolean } = $props();

	type Id = 'me' | Area | SkillId;
	type Spot = { id: Id; x: number; y: number };
	const spots = (o: Record<Id, [number, number]>): Spot[] => Object.entries(o).map(([id, [x, y]]) => ({ id: id as Id, x, y }));

	// `me` is the exact centre of both maps, where the portrait sits.
	const wide = spots({
		me: [350, 237],
		integration: [225, 160], platform: [475, 160], code: [225, 330], leadership: [475, 330], ai: [350, 385],
		mulesoft: [60, 62], api: [190, 28], camel: [325, 58], gateway: [62, 115], messaging: [80, 172], security: [80, 232],
		kubernetes: [441, 28], openshift: [548, 28], cicd: [645, 58], gitops: [645, 110], linux: [632, 162], ansible: [642, 214], elastic: [625, 266],
		java: [50, 290], go: [45, 342], sql: [80, 398], python: [195, 425],
		people: [625, 322], architecture: [618, 384], product: [460, 428]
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
	/** Opened with a click, so it stays when the pointer leaves. */
	let pinned = $state(false);
	/** The ring around the portrait invites a first look, and stops once the map has been opened. */
	let seen = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	function show(on: boolean) {
		clearTimeout(timer);
		open = on;
		if (on) seen = true;
		else { pinned = false; selected = null; }
	}
	/** Hover only where the map fits beside the text. Elsewhere it would move the page under the pointer. */
	const hovers = (e: PointerEvent) => e.pointerType === 'mouse' && matchMedia('(min-width: 75.01rem)').matches;
	const enter = (e: PointerEvent) => { if (hovers(e)) show(true); };
	const stay = () => clearTimeout(timer);
	const leave = (e: PointerEvent) => {
		clearTimeout(timer);
		if (hovers(e) && !pinned) timer = setTimeout(() => show(false), 400);
	};
	function toggle() {
		if (open && pinned) return show(false);
		show(true);
		pinned = true;
	}

	const areaOf = (id: Id) => skills.find((s) => s.id === id)?.area;
	const label = (id: Id) => (skills.find((s) => s.id === id) ?? areas.find((a) => a.id === id))!.name[lang];
	const edges = $derived(
		wide.filter((s) => s.id !== 'me').map(({ id }) => ({ from: areaOf(id) ?? 'me', to: id, lit: selected !== null && (id === selected || id === areaOf(selected)) }))
	);
	const used = $derived(selected ? entriesFor(selected) : []);
	const summary = $derived.by(() => {
		if (!selected) return ui.mapHint[lang];
		const n = used.length;
		const unit = lang === 'sv' ? (n === 1 ? 'roll' : 'roller') : n === 1 ? 'role' : 'roles';
		return `${label(selected)}: ${n} ${unit}, ${ui.latest[lang]} ${client(used[0], lang)}.`;
	});
</script>

<svelte:window onkeydown={(e) => { if (open && e.key === 'Escape') show(false); }} />

{#snippet spot({ id }: Spot)}
	{#if areaOf(id)}
		<button class="skill mono" aria-pressed={id === selected} onclick={() => (selected = id as SkillId)}>{label(id)}</button>
	{:else if id !== 'me'}
		<span class="hub">{label(id)}</span>
	{/if}
{/snippet}

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class={['stage', { open }]} onpointerenter={stay} onpointerleave={leave}>
	<div class="field">
		<div class="sun"></div>
		{#if open}
			<div class="map no-print" id="map">
				<div class="wide"><Net w={700} h={474} nodes={wide} {edges} node={spot} /></div>
				<div class="narrow"><Net w={350} h={620} nodes={narrow} {edges} node={spot} /></div>
			</div>
		{/if}
		{#if !seen}<span class="pulse no-print"></span>{/if}
		<button class="me" aria-expanded={open} aria-controls="map" onpointerenter={enter} onclick={toggle}>
			<img src={portrait} alt={ui.portrait[lang]} />
			<span class="tag no-print">{ui.mapTitle[lang]}<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1v10M1 6h10" /></svg></span>
		</button>
	</div>
	{#if open}
		<p class="caption no-print" aria-live="polite">
			{summary}
			{#if selected}<a href="#{used[0].id}" onclick={(e) => { e.preventDefault(); onopen(used[0].id); }}>{ui.details[lang]}</a>{/if}
		</p>
	{/if}
</div>

<style>
	.stage { position: relative; }
	.field { position: relative; height: 24rem; }
	.sun { position: absolute; left: 50%; top: 50%; width: 24rem; aspect-ratio: 1; margin: -12rem; border-radius: 50%; background: #fbdfae; animation: sunrise 2.2s cubic-bezier(0.2, 0.7, 0.2, 1) backwards; }
	@keyframes sunrise { from { transform: translateY(14rem) scale(0.8); opacity: 0; } }

	.stage { --size: 18.6rem; }
	.me { position: absolute; left: 50%; top: 50%; width: var(--size); height: var(--size); translate: -50% -50%; padding: 0; border: 5px solid var(--paper); border-radius: 50%; background: var(--night); transition: width 0.45s cubic-bezier(0.3, 0, 0.15, 1), height 0.45s cubic-bezier(0.3, 0, 0.15, 1); }
	.me:focus-visible { border-radius: 50%; }
	img { display: block; width: 100%; height: 100%; border-radius: 50%; object-fit: cover; }
	.tag { position: absolute; left: 50%; top: calc(100% + 0.35rem); translate: -50% 0; display: flex; align-items: center; gap: 0.55rem; padding: 0.45rem 1rem; border-radius: 6px; background: var(--night); color: var(--on-night); font-size: 1rem; font-weight: 600; line-height: 1.2; white-space: nowrap; transition: opacity 0.2s; }
	.tag svg { width: 0.75rem; height: 0.75rem; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; }
	.me:hover .tag { background: var(--spruce); }
	/* Spreads from the edge of the portrait to just outside the sun. */
	.pulse { position: absolute; left: 50%; top: 50%; width: var(--size); height: var(--size); translate: -50% -50%; border: 3px solid var(--copper); border-radius: 50%; opacity: 0; pointer-events: none; animation: pulse 3.2s ease-out 2.4s infinite; }
	@keyframes pulse { 0% { transform: scale(0.98); opacity: 0.75; } 65%, 100% { transform: scale(1.36); opacity: 0; } }
	@media (prefers-reduced-motion: reduce) { .pulse { display: none; } }
	.stage.open { --size: 8.5rem; }
	.open .me { border-width: 4px; }
	.open .tag { opacity: 0; }

	/* Reaches a little outside the stage, so opening it never moves the page. */
	.map { position: absolute; left: 0; top: 50%; width: 100%; translate: 0 -50%; }
	.narrow { display: none; }
	.map :global(.pop) { animation-delay: calc(0.1s + var(--i) * 14ms); }
	.map :global(.link) { animation-delay: calc(0.1s + var(--i) * 14ms); animation-duration: 0.5s; }
	.hub { display: block; padding: 0.5rem 0.8rem; border-radius: 6px; background: var(--night); color: var(--on-night); font-weight: 700; line-height: 1.2; }
	.skill { display: block; max-width: 8.5rem; min-height: 2rem; padding: 0.3rem 0.55rem; border: 1.5px solid transparent; border-radius: 6px; background: var(--paper); font-size: 0.78rem; font-weight: 600; line-height: 1.2; }
	.skill:hover { border-color: var(--spruce); }
	.skill[aria-pressed='true'] { background: var(--spruce); color: #fff; }

	.caption { position: absolute; left: 50%; top: calc(100% + 2.2rem); width: max-content; max-width: 100%; translate: -50% 0; padding: 0.4rem 0.9rem; border-radius: 6px; background: var(--paper); text-align: center; font-size: 0.95rem; font-weight: 500; }
	.caption a { margin-left: 0.4rem; font-weight: 600; text-underline-offset: 0.2em; white-space: nowrap; }

	@media (max-width: 75rem) {
		.stage { width: 17rem; }
		.field { height: 17rem; }
		.sun { width: 17rem; margin: -8.5rem; }
		.stage { --size: 13rem; }
		.stage.open { width: 100%; max-width: 46rem; margin-inline: auto; }
		.open .field { height: auto; }
		.open .map { position: relative; top: 0; translate: none; }
		.caption { position: static; width: fit-content; translate: none; min-height: 3.5rem; margin: 1rem auto 0; display: grid; align-content: center; }
	}
	@media (max-width: 48rem) {
		.stage { grid-row: 1; width: 11rem; margin-left: -0.5rem; }
		.field { height: 11rem; }
		.sun { width: 11rem; margin: -5.5rem; }
		.stage { --size: 9rem; }
		.me { border-width: 4px; }
		.tag { top: calc(100% + 0.2rem); font-size: 0.9rem; padding: 0.4rem 0.75rem; }
		.stage.open { --size: 5.75rem; max-width: 26rem; }
		.stage:not(.open) { margin-bottom: 1rem; }
		.wide { display: none; }
		.narrow { display: block; }
		.hub { font-size: 0.95rem; padding: 0.5rem 0.7rem; }
		.skill { max-width: 9rem; font-size: 0.76rem; padding: 0.35rem 0.5rem; }
	}
	@media (max-width: 24rem) { .stage.open { --size: 4.75rem; } .hub { font-size: 0.85rem; padding-inline: 0.55rem; } .skill { font-size: 0.72rem; padding-inline: 0.4rem; } }

	@media print {
		.stage { width: 9rem; }
		.field { height: 9rem; }
		.sun { display: none; }
		.stage, .stage.open { --size: 9rem; }
		.me, .open .me { border: 0; }
	}
</style>
