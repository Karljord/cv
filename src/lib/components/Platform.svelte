<script lang="ts">
	import { resolve } from '$app/paths';
	import { entries, person, ui, type Lang, type Text } from '#lib/cv.ts';
	import { edges, nodes, parts, systems, type FlowNode, type PartId } from '#lib/diagram.ts';
	import Net from './Net.svelte';

	/** The second page: the diagram, with the technology behind each part. */
	let { lang }: { lang: Lang } = $props();

	let active = $state<PartId>('engine');
	const part = $derived(parts[active]);
	const partOf = new Map(nodes.map((n) => [n.id, n.part]));
	const links = $derived(edges.map(([from, to]) => ({ from, to, lit: partOf.get(from) === active || partOf.get(to) === active })));
	const along = nodes.map((n) => ({ ...n, x: 95 + n.col * 177.5, y: n.row * 280 }));
	const down = nodes.map((n) => ({ ...n, x: 70 + ((n.row - 0.14) / 0.72) * 210, y: 25 + n.col * 92 }));
	const text = (t: Text | string) => (typeof t === 'string' ? t : t[lang]);
	const home = $derived(resolve(lang === 'sv' ? 'sv/' : '/'));
</script>

<svelte:head>
	<title>{ui.platformTitle[lang]} | {person.name}</title>
	<meta name="description" content={ui.platformIntro[lang]} />
</svelte:head>

{#snippet box(n: FlowNode)}
	{#if n.part}
		<button class={['box mono', { core: n.core }]} aria-pressed={n.part === active} aria-controls="part" onclick={() => (active = n.part!)}>{n.label[lang]}</button>
	{:else}
		<span class="box mono">{n.label[lang]}</span>
	{/if}
{/snippet}

<main>
	<div class="wrap">
		<nav>
			<a href={home}>{ui.back[lang]}</a>
			<a data-sveltekit-reload href={resolve(lang === 'sv' ? 'platform/' : 'sv/platform/')} hreflang={lang === 'en' ? 'sv' : 'en'} lang={lang === 'en' ? 'sv' : 'en'}>{ui.switchLang[lang]}</a>
		</nav>

		<h1>{ui.platformTitle[lang]}</h1>
		<p class="lead">{ui.platformIntro[lang]}</p>

		<div class="wide"><Net w={900} h={280} nodes={along} edges={links} curve="x" node={box} /></div>
		<div class="narrow"><Net w={350} h={420} nodes={down} edges={links} curve="y" node={box} /></div>

		<article id="part" aria-live="polite">
			<h2 class="mono">{text(part.title)}</h2>
			<div class="cols">
				<div><h3>{ui.partWhat[lang]}</h3><p>{part.what[lang]}</p></div>
				<div><h3>{ui.did[lang]}</h3><p>{part.did[lang]}</p></div>
				{#if part.why}<div><h3>{ui.partWhy[lang]}</h3><p>{part.why[lang]}</p></div>{/if}
				<div>
					<h3>{ui.partStack[lang]}</h3>
					<p class="mono">{part.stack.join(', ')}</p>
					<h3 class="where">{ui.partWhere[lang]}</h3>
					{#each entries.filter((e) => part.entries.includes(e.id)) as e (e.id)}<a href="{home}#{e.id}">{e.org[lang]}</a>{/each}
				</div>
			</div>
		</article>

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
		--spruce: #86d3b4; --copper: #f2a65e; --link: #5f9584; --lit: #f2a65e;
		min-height: 100dvh; padding-bottom: clamp(3.5rem, 8vw, 6rem); color: var(--ink); background: var(--mist);
	}
	nav { display: flex; justify-content: space-between; gap: 1rem; padding-block: 0.6rem; }
	nav a { padding: 0.6rem 0; font-weight: 600; text-underline-offset: 0.25em; }
	h1 { margin-top: clamp(1.5rem, 4vw, 3rem); font-size: clamp(1.9rem, 4.5vw, 3rem); font-weight: 800; letter-spacing: -0.03em; }
	.lead { margin: 1rem 0 2.5rem; max-width: 40rem; font-size: 1.1rem; color: var(--ink-soft); }

	.narrow { display: none; }
	.box { display: block; padding: 0.6rem 0.95rem; border-radius: 6px; border: 1.5px solid transparent; color: var(--ink-soft); background: var(--mist); font-size: 0.95rem; font-weight: 600; text-align: center; line-height: 1.2; }
	button.box { min-height: 2.75rem; color: var(--ink); background: var(--paper); border-color: var(--spruce); transition: background 0.2s, color 0.2s; }
	button.core { background: var(--night); }
	button.box:hover { border-color: var(--copper); }
	button[aria-pressed='true'] { background: var(--copper); border-color: var(--copper); color: var(--night); }

	article { margin-top: 2.5rem; padding: 1.5rem 1.6rem 1.6rem; border-radius: 8px; background: var(--night); }
	h2 { font-size: 1.25rem; font-weight: 700; }
	.cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr)); gap: 1.25rem 2.5rem; margin-top: 1rem; }
	h3 { margin-bottom: 0.3rem; font-size: 1rem; font-weight: 600; color: var(--copper); letter-spacing: 0; }
	.where { margin-top: 0.9rem; }
	article .mono:not(h2) { font-size: 0.9rem; }
	article a { display: block; width: fit-content; padding-block: 0.15rem; text-underline-offset: 0.2em; }

	.systems { margin-top: 3.5rem; font-size: 1.45rem; }
	dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.75rem 2.5rem; margin: 1.5rem 0 0; }
	dt { font-weight: 600; }
	dd { margin: 0.3rem 0 0; font-size: 0.9rem; color: var(--ink-soft); }

	@media (max-width: 60rem) { .box { font-size: 0.82rem; padding: 0.5rem 0.65rem; } dl { grid-template-columns: 1fr 1fr; } }
	@media (max-width: 48rem) {
		.wide { display: none; }
		.narrow { display: block; max-width: 26rem; margin-inline: auto; }
		.box { font-size: 0.78rem; padding-inline: 0.5rem; }
		.box:not(.core) { max-width: 7rem; }
		span.box:not(.core) { max-width: 5.25rem; padding-inline: 0.25rem; }
		article { padding: 1.1rem; }
	}
	@media (max-width: 34rem) { dl { grid-template-columns: 1fr; } }
</style>
