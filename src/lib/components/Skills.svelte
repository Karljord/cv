<script lang="ts">
	import { resolve } from '$app/paths';
	import { blocks, person, ui, type Lang } from '#lib/cv.ts';
	import { edges, nodes, systems, type FlowNode } from '#lib/diagram.ts';
	import Net from './Net.svelte';

	let { lang }: { lang: Lang } = $props();

	const links = edges.map(([from, to]) => ({ from, to }));
	const along = nodes.map((n) => ({ ...n, x: 95 + n.col * 177.5, y: n.row * 260 }));
	const down = nodes.map((n) => ({ ...n, x: 70 + ((n.row - 0.14) / 0.72) * 210, y: 25 + n.col * 92 }));
</script>

{#snippet box(n: FlowNode)}
	<span class={['box mono', { core: n.core }]}>{n.label[lang]}</span>
{/snippet}

<section class="section" id="skills">
	<div class="wrap">
		<h2 data-station>{ui.skills[lang]}</h2>

		<div class="blocks">
			{#each blocks as b (b.name.en)}
				<article>
					<p class="name">{b.name[lang]}</p>
					<h3>{b.claim[lang]}</h3>
					<p>{b.body[lang]}</p>
					{#if b.tech.length}<p class="tech mono">{b.tech.join(', ')}</p>{/if}
				</article>
			{/each}
		</div>

		<figure class="no-print">
			<div class="wide"><Net w={900} h={260} nodes={along} edges={links} curve="x" node={box} /></div>
			<div class="narrow"><Net w={350} h={420} nodes={down} edges={links} curve="y" node={box} /></div>
			<figcaption>{ui.diagram[lang]}</figcaption>
		</figure>

		<a class="more no-print" href={resolve(lang === 'sv' ? 'sv/skills/' : 'skills/')}>{ui.mapLink[lang]}</a>

		<p class="next"><strong>{ui.next[lang]}:</strong> {person.next[lang]}</p>
		<p class="print-only sys"><strong>{ui.systems[lang]}:</strong> {systems.flatMap((g) => g.items.map((t) => (typeof t === 'string' ? t : t[lang]))).join(', ')} {ui.andMore[lang]}</p>
	</div>
</section>

<style>
	@media screen {
		section {
			--ink: #eaf2ee; --ink-soft: #b5cdc2; --line: #41705f; --paper: #17463a; --mist: #103a2f;
			--spruce: #86d3b4; --copper: #f2a65e; --link: #5f9584;
			color: var(--ink);
			background: var(--mist);
		}
	}
	.blocks { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.5rem 3.5rem; margin-top: 2.5rem; }
	.name { font-weight: 600; color: var(--copper); }
	h3 { margin-top: 0.4rem; font-size: 1.45rem; font-weight: 700; line-height: 1.2; }
	h3 + p { margin-top: 0.8rem; color: var(--ink-soft); }
	.tech { margin-top: 0.9rem; font-size: 0.9rem; line-height: 1.6; }

	figure { margin: 4rem 0 0; }
	figcaption { margin-top: 1.75rem; text-align: center; color: var(--ink-soft); }
	.narrow { display: none; }
	.box { display: block; padding: 0.6rem 0.95rem; border-radius: 6px; background: var(--paper); border: 1.5px solid var(--line); font-size: 0.95rem; font-weight: 600; text-align: center; line-height: 1.2; }
	.core { background: var(--night); border-color: var(--spruce); }

	.more { display: inline-block; margin-top: 2.5rem; padding-block: 0.5rem; font-size: 1.1rem; font-weight: 600; text-decoration-color: var(--copper); text-underline-offset: 0.3em; }
	.next { margin-top: 2rem; padding-top: 1.25rem; border-top: 1px solid var(--line); font-size: 1.15rem; }

	@media (max-width: 60rem) {
		.blocks { grid-template-columns: 1fr; max-width: 38rem; }
		.box { font-size: 0.82rem; padding: 0.5rem 0.65rem; }
	}
	@media (max-width: 48rem) {
		figure { margin-top: 3rem; }
		.wide { display: none; }
		.narrow { display: block; max-width: 26rem; margin-inline: auto; }
		.box { font-size: 0.78rem; padding-inline: 0.5rem; }
		.narrow .box:not(.core) { max-width: 7rem; }
	}
	@media print {
		.blocks { grid-template-columns: repeat(3, 1fr); max-width: none; gap: 1.5rem; margin-top: 1rem; }
		h3 { font-size: 1.15rem; }
		.next { margin-top: 1rem; padding-top: 0.6rem; font-size: 1rem; }
		.sys { margin-top: 0.6rem; }
	}
</style>
