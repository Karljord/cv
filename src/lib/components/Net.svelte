<script lang="ts" module>
	export type NetNode = { id: string; x: number; y: number };
	export type NetEdge = { from: string; to: string; state?: 'lit' | 'dim' };
</script>

<script lang="ts" generics="N extends NetNode">
	import type { Snippet } from 'svelte';

	/** Nodes in HTML on top of SVG links, with signals travelling along the links. */
	let {
		w,
		h,
		nodes,
		edges,
		curve = 'none',
		node
	}: {
		w: number;
		h: number;
		nodes: N[];
		edges: NetEdge[];
		curve?: 'none' | 'x' | 'y';
		node: Snippet<[N]>;
	} = $props();

	const at = $derived(new Map(nodes.map((n) => [n.id, n])));

	function path(e: NetEdge) {
		const a = at.get(e.from)!;
		const b = at.get(e.to)!;
		if (curve === 'x') { const m = (a.x + b.x) / 2; return `M${a.x} ${a.y}C${m} ${a.y} ${m} ${b.y} ${b.x} ${b.y}`; }
		if (curve === 'y') { const m = (a.y + b.y) / 2; return `M${a.x} ${a.y}C${a.x} ${m} ${b.x} ${m} ${b.x} ${b.y}`; }
		return `M${a.x} ${a.y}L${b.x} ${b.y}`;
	}
</script>

<div class="net" style:aspect-ratio="{w} / {h}">
	<svg viewBox="0 0 {w} {h}" aria-hidden="true">
		{#each edges as e, i (`${e.from}-${e.to}`)}
			<path class={['link', e.state]} d={path(e)} pathLength="100" style:--i={i} />
			<path class={['pulse loop', e.state]} d={path(e)} pathLength="100" style:--i={i} />
		{/each}
	</svg>
	{#each nodes as n, i (n.id)}
		<div class="node" style:left="{(n.x / w) * 100}%" style:top="{(n.y / h) * 100}%" style:--i={i}>
			<div class="pop">{@render node(n)}</div>
		</div>
	{/each}
</div>

<style>
	.net { position: relative; width: 100%; }
	svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
	path { fill: none; stroke-linecap: round; }
	.link { stroke: var(--link, #4d7568); stroke-width: 1.5; stroke-dasharray: 100; animation: draw 0.9s ease-out backwards; animation-delay: calc(0.15s + var(--i) * 45ms); transition: opacity 0.7s, stroke 0.3s; }
	.link.lit { stroke: var(--lit, var(--spruce)); stroke-width: 2.5; }
	.dim { opacity: 0.25; }
	/* One short dash per link, sliding from start to end. */
	.pulse { stroke: var(--copper); stroke-width: 7; stroke-dasharray: 0.1 200; opacity: 0; animation: travel 2.6s linear infinite; animation-delay: calc(1.2s + var(--i) * 0.31s); }
	.pulse.dim { visibility: hidden; }

	.node { position: absolute; translate: -50% -50%; width: max-content; }
	.pop { animation: pop 0.5s cubic-bezier(0.2, 0.9, 0.3, 1.2) backwards; animation-delay: calc(var(--i) * 45ms); }

	@keyframes draw { from { stroke-dashoffset: 100; } }
	@keyframes travel { 0% { stroke-dashoffset: 0; opacity: 0; } 10%, 60% { opacity: 1; } 70%, 100% { stroke-dashoffset: -100; opacity: 0; } }
	@keyframes pop { from { opacity: 0; scale: 0.7; } }
</style>
