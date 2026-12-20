<script lang="ts">
	import { areas, entries, skills, ui, type Lang, type SkillId, type Text } from '#lib/cv.ts';
	import { panels, systems, type FlowNode, type PanelId } from '#lib/panels.ts';
	import { parts, type Part, type PartId } from '#lib/parts.ts';
	import { entriesFor, formatPeriod } from '#lib/time.ts';
	import Net from './Net.svelte';

	let {
		lang,
		panel = $bindable(),
		selected,
		onselect,
		onopen
	}: {
		lang: Lang;
		panel: PanelId;
		selected: SkillId | null;
		onselect: (id: SkillId | null) => void;
		onopen: (entryId: string) => void;
	} = $props();

	const current = $derived(panels.find((p) => p.id === panel)!);
	let picked = $state<{ panel: PanelId; part: PartId } | null>(null);
	const active = $derived(picked?.panel === panel ? picked.part : current.start);
	const part: Part = $derived(parts[active]);
	const label = (id: string) => text(current.nodes.find((n) => n.id === id)!.label);
	const partOf = (id: string) => current.nodes.find((n) => n.id === id)!.part;
	const edges = $derived(
		current.edges.map(([from, to]) => ({ from, to, state: partOf(from) === active || partOf(to) === active ? ('lit' as const) : undefined }))
	);
	/** What the diagram says flows in and out of the selected part. */
	const flows = $derived(
		panel === 'migration' || panel === 'leadership'
			? []
			: [
					{ name: ui.partIn, items: current.edges.filter(([a, b]) => partOf(b) === active && partOf(a) !== active).map(([a]) => label(a)) },
					{ name: ui.partOut, items: current.edges.filter(([a, b]) => partOf(a) === active && partOf(b) !== active).map(([, b]) => label(b)) }
				].filter((f) => f.items.length)
	);
	const along = (nodes: FlowNode[]) => nodes.map((n) => ({ ...n, x: 95 + n.col * 177.5, y: n.row * 280 }));
	const down = (nodes: FlowNode[]) => {
		// The migration rows read better side by side than turned on end.
		if (panel === 'migration') return nodes.map((n) => ({ ...n, x: n.col < 2 ? 90 : 260, y: n.row * 440 }));
		return nodes.map((n) => ({ ...n, x: 70 + ((n.row - 0.14) / 0.72) * 210, y: 25 + n.col * 97 }));
	};
	const text = (t: Text | string) => (typeof t === 'string' ? t : t[lang]);
	const name = (id: SkillId) => skills.find((s) => s.id === id)!.name[lang];
</script>

{#snippet box(n: FlowNode)}
	{#if n.part}
		<button class={['box mono', n.kind]} aria-pressed={n.part === active} aria-controls="part" onclick={() => (picked = { panel, part: n.part! })}>{text(n.label)}</button>
	{:else}
		<span class={['box mono', n.kind]}>{text(n.label)}</span>
	{/if}
{/snippet}

<section class="section" id="skills">
	<div class="wrap">
		<h2 data-station>{ui.skills[lang]}</h2>

		<div class="tabs no-print" role="group" aria-label={ui.skills[lang]}>
			{#each panels as p (p.id)}
				<button aria-pressed={panel === p.id} onclick={() => { panel = p.id; onselect(null); }}>{p.name[lang]}</button>
			{/each}
		</div>

		{#key current.id}
			<div class="panel no-print">
				<div class="words">
					<h3>{current.claim[lang]}</h3>
					<p>{current.body[lang]}</p>
				</div>
				<div class="flow wide"><Net w={900} h={280} nodes={along(current.nodes)} {edges} curve="x" node={box} /></div>
				<div class="flow narrow"><Net w={350} h={440} nodes={down(current.nodes)} {edges} curve={panel === 'migration' ? 'x' : 'y'} node={box} /></div>
				<p class="hint">{(panel === 'ai' ? ui.partHintAi : ui.partHint)[lang]}</p>
				<div id="part" aria-live="polite">
					{#key active}
						<article class="part">
							<h4 class="mono">{text(part.title)}</h4>
							<div class="cols">
								<div><h5>{(panel === 'migration' ? ui.partMove : ui.partWhat)[lang]}</h5><p>{part.what[lang]}</p></div>
								<div><h5>{(panel === 'ai' ? ui.partIdea : ui.partDid)[lang]}</h5><p>{part.did[lang]}</p></div>
								{#if part.why}<div><h5>{ui.partWhy[lang]}</h5><p>{part.why[lang]}</p></div>{/if}
								{#if flows.length || part.stack.length || part.entries.length}<dl class="spec">
									{#each flows as f (f.name.en)}<div><dt>{f.name[lang]}</dt><dd class="mono">{f.items.join(', ')}</dd></div>{/each}
									{#if part.stack.length}<div><dt>{ui.partStack[lang]}</dt><dd class="mono">{part.stack.join(', ')}</dd></div>{/if}
									{#if part.entries.length}
										<div>
											<dt>{ui.partWhere[lang]}</dt>
											<dd>
												{#each entries.filter((e) => part.entries.includes(e.id)) as e (e.id)}
													<a href="#{e.id}" onclick={(ev) => { ev.preventDefault(); onopen(e.id); }}>{e.org[lang]}</a>
												{/each}
											</dd>
										</div>
									{/if}
								</dl>{/if}
							</div>
						</article>
					{/key}
				</div>
			</div>
			{#if current.id === 'integration'}
				<div class="systems no-print">
					<h4>{ui.systems[lang]}</h4>
					<dl>
						{#each systems as g, i (g.name.en)}
							<div style:--i={i}>
								<dt>{g.name[lang]}</dt>
								<dd><ul class="mono">{#each g.items as item (text(item))}<li>{text(item)}</li>{/each}</ul></dd>
							</div>
						{/each}
					</dl>
				</div>
			{/if}
		{/key}

		{#if current.skills.length}<div class="proof no-print">
			<p id="chips-label">{ui.chips[lang]}</p>
			<div class="chips" role="group" aria-labelledby="chips-label">
				{#each current.skills as id (id)}
					<button aria-pressed={selected === id} onclick={() => onselect(selected === id ? null : id)}>{name(id)}</button>
				{/each}
			</div>
			{#if selected}
				{#key selected}
					<ul class="evidence">
						{#each entriesFor(selected) as e, i (e.id)}
							<li style:--i={i}>
								<a href="#{e.id}" onclick={(ev) => { ev.preventDefault(); onopen(e.id); }}>{e.role[lang]}</a>
								<span>{e.org[lang]}</span>
								<span class="mono">{formatPeriod(e, lang)}</span>
							</li>
						{/each}
					</ul>
				{/key}
			{/if}
		</div>{/if}

		<dl class="print-only">
			{#each areas as a (a.id)}
				<div><dt>{a.name[lang]}</dt><dd>{skills.filter((s) => s.area === a.id).map((s) => s.name[lang]).join(', ') || a.summary[lang]}</dd></div>
			{/each}
		</dl>
		<p class="print-only sys"><strong>{ui.systems[lang]}:</strong> {systems.flatMap((g) => g.items.map(text)).join(', ')} {ui.andMore[lang]}</p>
	</div>
</section>

<style>
	/* Deep spruce, so the diagrams read like a live view of a system. */
	@media screen {
		section {
			--ink: #eaf2ee; --ink-soft: #b5cdc2; --line: #41705f; --paper: #17463a; --mist: #103a2f;
			--spruce: #86d3b4; --spruce-track: #1d5143; --copper: #f2a65e; --link: #5f9584; --lit: #f2a65e;
			color: var(--ink);
			background: var(--mist);
		}
	}
	button { border: 1.5px solid transparent; background: none; border-radius: 6px; font-weight: 600; transition: background 0.2s, color 0.2s; }
	.tabs { display: flex; flex-wrap: wrap; gap: 0.35rem; margin: 1.5rem 0 0 -1rem; }
	.tabs button { padding: 0.6rem 1rem; min-height: 2.75rem; font-size: 1.1rem; }
	.tabs button:hover { background: var(--spruce-track); }
	.tabs [aria-pressed='true'], .tabs [aria-pressed='true']:hover { background: var(--on-night); color: var(--night); }

	.panel { margin-top: 2rem; }
	.words { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem 4rem; align-items: start; animation: rise 0.5s ease-out backwards; }
	h3 { font-size: clamp(1.4rem, 3vw, 1.9rem); font-weight: 700; }
	.words p { color: var(--ink-soft); }
	.flow { margin-top: 2.5rem; }
	.flow.narrow { display: none; }
	.box { display: block; padding: 0.6rem 0.95rem; border-radius: 6px; background: var(--paper); border: 1.5px solid var(--line); font-size: 0.95rem; font-weight: 600; text-align: center; line-height: 1.2; max-width: 13rem; }
	button.box { min-height: 2.6rem; }
	button.box:hover { border-color: var(--copper); }
	.box.core { background: var(--night); border-color: var(--spruce); box-shadow: 0 0 1.4rem rgb(134 211 180 / 0.28); }
	.box.old { border-style: dashed; background: var(--mist); color: var(--ink-soft); }
	.box[aria-pressed='true'] { background: var(--copper); border-color: var(--copper); color: var(--night); box-shadow: 0 0 1.6rem rgb(242 166 94 / 0.4); }

	.hint { margin-top: 2rem; color: var(--ink-soft); }
	.part { margin-top: 0.9rem; padding: 1.4rem 1.6rem 1.5rem; border: 1.5px solid var(--copper); border-radius: 8px; background: var(--night); animation: rise 0.35s ease-out backwards; }
	.cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr)); gap: 1.25rem 2.5rem; margin-top: 0.9rem; }
	h5 { margin: 0 0 0.25rem; font-size: 0.95rem; font-weight: 600; color: var(--copper); }
	.spec { margin: 0; display: grid; gap: 0.5rem; align-content: start; }
	.spec > div { display: grid; grid-template-columns: 4.2rem 1fr; animation: none; }
	.spec dt { color: var(--copper); font-size: 0.95rem; font-weight: 600; }
	.spec dd { margin: 0; font-size: 0.9rem; }
	.spec a { display: block; font-size: 1rem; text-underline-offset: 0.2em; }

	.systems { margin-top: 3rem; }
	h4 { margin: 0; font-size: 1.2rem; font-weight: 700; letter-spacing: -0.01em; }
	.systems dl { display: grid; grid-template-columns: repeat(6, 1fr); gap: 1.5rem 1.75rem; margin: 1rem 0 0; }
	.systems dl > div { border-top: 2px solid var(--spruce); padding-top: 0.6rem; animation: rise 0.45s ease-out backwards; animation-delay: calc(0.3s + var(--i) * 80ms); animation-timeline: auto; }
	.systems dt { color: var(--ink-soft); font-size: 0.95rem; }
	.systems dd { margin: 0.3rem 0 0; }
	.systems ul { list-style: none; padding: 0; }
	.systems li { font-size: 0.95rem; font-weight: 500; line-height: 1.55; }
	@media (max-width: 72rem) { .systems dl { grid-template-columns: repeat(3, 1fr); } }
	@media (max-width: 48rem) { .systems dl { grid-template-columns: 1fr 1fr; gap: 1.5rem; } }

	.proof { margin-top: 2.5rem; }
	.proof > p { color: var(--ink-soft); }
	.chips { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-top: 0.75rem; }
	.chips button { border-color: var(--line); padding: 0.45rem 0.9rem; min-height: 2.6rem; }
	.chips button:hover { background: var(--spruce-track); }
	.chips [aria-pressed='true'], .chips [aria-pressed='true']:hover { background: var(--copper); border-color: var(--copper); color: var(--night); }
	.evidence { list-style: none; padding: 0; margin-top: 1.5rem; display: grid; grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr)); gap: 1.25rem 2rem; }
	.evidence li { border-top: 2px solid var(--copper); padding-top: 0.6rem; line-height: 1.4; animation: rise 0.4s ease-out backwards; animation-delay: calc(var(--i) * 60ms); }
	.evidence a { font-weight: 650; text-underline-offset: 0.2em; }
	.evidence span { display: block; color: var(--ink-soft); font-size: 0.95rem; }

	@keyframes rise { from { opacity: 0; translate: 0 14px; } }

	@media (max-width: 60rem) { .box { font-size: 0.82rem; padding: 0.5rem 0.65rem; max-width: 8.5rem; } }
	@media (max-width: 48rem) {
		.words { grid-template-columns: 1fr; }
		.flow.wide { display: none; }
		.flow.narrow { display: block; max-width: 26rem; margin-inline: auto; }
		.box { font-size: 0.78rem; padding-inline: 0.5rem; }
		.flow.narrow .box:not(.core, .old) { max-width: 7rem; }
		.part { padding: 1.1rem 1.1rem 1.25rem; }
	}
	@media print {
		.sys { margin-top: 1rem; }
		dl { display: grid; grid-template-columns: repeat(5, 1fr); gap: 1.25rem; margin: 1rem 0 0; }
		dt { font-weight: 700; }
		dd { margin: 0.2rem 0 0; }
	}
</style>
