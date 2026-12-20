<script lang="ts">
	import { AS_OF, entries, skills, ui, type Entry, type Lang, type SkillId } from '#lib/cv.ts';
	import { endOf, formatPeriod, month } from '#lib/time.ts';

	let {
		lang,
		selected,
		onclear,
		open = $bindable()
	}: { lang: Lang; selected: SkillId | null; onclear: () => void; open: string | null } = $props();

	let from = $state(2019);

	const groups = [
		{ name: ui.assignments, items: entries.filter((e) => e.kind === 'assignment') },
		{ name: ui.background, items: entries.filter((e) => e.kind === 'background') }
	];

	const start = $derived(from * 12);
	const end = month(AS_OF) + 1;
	const years = $derived(
		Array.from({ length: 2027 - from }, (_, i) => from + i).filter((y) => from === 2019 || (y - from) % 3 === 0)
	);
	const pct = (m: number) => ((Math.max(m, start) - start) / (end - start)) * 100;
	const skillName = $derived(skills.find((s) => s.id === selected)?.name[lang]);
	const dimmed = (e: Entry) => selected !== null && !e.skills.includes(selected);
</script>

<section class="section" id="timeline">
	<div class="wrap">
		<h2 data-station>{ui.timeline[lang]}</h2>
		<p class="intro no-print">{ui.timelineIntro[lang]}</p>

		<div class="controls no-print">
			<div class="range" role="group" aria-label={ui.rangeLabel[lang]}>
				<button aria-pressed={from === 2019} onclick={() => (from = 2019)}>{ui.rangeTech[lang]}</button>
				<button aria-pressed={from === 2009} onclick={() => (from = 2009)}>{ui.rangeAll[lang]}</button>
			</div>
			{#if selected}
				<p>
					{ui.highlighting[lang]} <strong>{skillName}</strong>
					<button class="clear" onclick={onclear}>{ui.clear[lang]}</button>
				</p>
			{/if}
		</div>

		<div class="axis mono no-print" aria-hidden="true">
			<div>
				{#each years as y (y)}<span style:left="{pct(y * 12)}%">{y}</span>{/each}
			</div>
		</div>

		{#each groups as group (group.name.en)}
			<h3>{group.name[lang]}</h3>
			<ul>
				{#each group.items as e (e.id)}
					<li id={e.id} class={{ dimmed: dimmed(e), open: open === e.id }}>
						<button
							class="row"
							aria-expanded={open === e.id}
							aria-controls="{e.id}-detail"
							onclick={() => (open = open === e.id ? null : e.id)}
						>
							<span class="label">
								<strong>{e.role[lang]}</strong>
								<span>{e.org[lang]}</span>
								<span class="period mono">{formatPeriod(e, lang)}</span>
							</span>
							<span class="lane no-print" aria-hidden="true">
								{#each years as y (y)}<i style:left="{pct(y * 12)}%"></i>{/each}
								{#if endOf(e) > start}
									<b
										class={{
											ongoing: !e.end,
											hit: selected !== null && !dimmed(e),
											cut: month(e.start) < start
										}}
										style:left="{pct(month(e.start))}%"
										style:width="{pct(endOf(e)) - pct(month(e.start))}%"
									></b>
								{:else}
									<em>← {e.start.slice(0, 4)}–{e.end?.slice(0, 4)}</em>
								{/if}
							</span>
							<span class="chevron no-print" aria-hidden="true"></span>
						</button>
						<div class="detail" id="{e.id}-detail"><div class="inner">
							<p>{e.summary[lang]}</p>
							{#if e.points[lang].length}
								<ul>{#each e.points[lang] as p (p)}<li>{p}</li>{/each}</ul>
							{/if}
							{#if e.tech.length}<ul class="tech mono">{#each e.tech as t (t)}<li>{t}</li>{/each}</ul>{/if}
						</div></div>
					</li>
				{/each}
			</ul>
		{/each}
	</div>
</section>

<style>
	section { background: var(--paper); }
	.controls { display: flex; flex-wrap: wrap; gap: 0.75rem 1.5rem; align-items: center; margin-top: 1.5rem; min-height: 2.75rem; }
	.range { display: flex; border: 1.5px solid var(--night); border-radius: 6px; overflow: hidden; }
	.range button { border: 0; background: none; padding: 0 1rem; min-height: 2.6rem; font-weight: 600; }
	.range button:focus-visible { outline-offset: -4px; }
	.range [aria-pressed='true'] { background: var(--night); color: var(--on-night); }
	.clear { border: 0; background: none; padding: 0.6rem 0.4rem; text-decoration: underline; text-underline-offset: 0.2em; }

	/* Axis and rows share one column grid so the years line up with the bars. */
	.axis, .row { display: grid; grid-template-columns: 19rem minmax(0, 1fr) 1.25rem; column-gap: 1.5rem; }
	.axis { position: sticky; top: 0; z-index: 2; background: var(--paper); margin-top: 1.25rem; border-bottom: 1px solid var(--line); }
	.axis div { grid-column: 2; position: relative; height: 2.25rem; }
	.axis span { position: absolute; bottom: 0.4rem; font-size: 0.9rem; color: var(--ink-soft); font-variant-numeric: tabular-nums; }

	h3 { font-size: 1.2rem; font-weight: 700; margin-top: 1.75rem; padding-bottom: 0.5rem; }
	h3 + ul { list-style: none; padding: 0; }
	h3 + ul > li { border-top: 1px solid var(--line); scroll-margin-top: 3rem; }

	.row { width: 100%; align-items: center; border: 0; background: none; padding: 0.7rem 0; text-align: left; line-height: 1.35; }
	.row:hover { background: var(--mist); }
	.label { transition: opacity 0.2s; }
	.label strong, .label > span { display: block; }
	.label strong { font-weight: 650; }
	.label > span { font-size: 0.95rem; color: var(--ink-soft); }
	.label > .period { font-size: 0.86rem; }

	.lane { position: relative; align-self: stretch; }
	.lane i { position: absolute; inset-block: -0.7rem; width: 1px; background: #dbe5e0; }
	.lane b { position: absolute; top: calc(50% - 8px); height: 16px; min-width: 6px; border-radius: 4px; background: var(--spruce); transition: left 0.35s, width 0.35s, opacity 0.2s; }
	.lane b.ongoing { border-radius: 4px 0 0 4px; }
	.lane b.cut { border-top-left-radius: 0; border-bottom-left-radius: 0; }
	.lane b.hit { background: var(--copper); }
	.lane em { position: absolute; top: calc(50% - 0.7em); background: var(--paper); padding-right: 0.5rem; font-style: normal; font-size: 0.95rem; color: var(--ink-soft); }
	.dimmed .lane b { opacity: 0.22; }

	@supports (animation-timeline: view()) {
		@media (prefers-reduced-motion: no-preference) {
			.lane b { transform-origin: 0 50%; animation: grow linear backwards; animation-timeline: view(); animation-range: entry 0% cover 10%; }
		}
	}
	@keyframes grow { from { transform: scaleX(0); } }

	.chevron { width: 0.6rem; height: 0.6rem; border: solid var(--ink-soft); border-width: 0 2px 2px 0; transform: rotate(45deg); transition: transform 0.2s; }
	.open .chevron { transform: rotate(-135deg); }

	.detail { display: grid; grid-template-rows: 0fr; visibility: hidden; opacity: 0; padding-left: 20.5rem; max-width: 62rem; transition: grid-template-rows 0.35s ease, opacity 0.25s, visibility 0.35s; }
	.open .detail { grid-template-rows: 1fr; visibility: visible; opacity: 1; }
	.inner { overflow: hidden; min-height: 0; }
	.inner > :first-child { padding-top: 0.25rem; }
	.inner > :last-child { padding-bottom: 1.75rem; }
	.detail ul { list-style: disc; padding-left: 1.4rem; margin-top: 0.6rem; }
	.detail li { padding-block: 0.15rem; }
	.detail li::marker { color: var(--spruce); }
	.detail .tech { list-style: none; padding-left: 0; display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 1rem; font-size: 0.86rem; }
	.detail .tech li { padding: 0.15rem 0.5rem; border: 1px solid var(--line); border-radius: 4px; }

	@media (max-width: 48rem) {
		.axis { grid-template-columns: minmax(0, 1fr); }
		.axis div { grid-column: 1; }
		.axis span { font-size: 0.8rem; }
		.row { grid-template-columns: minmax(0, 1fr) 1.25rem; row-gap: 0.5rem; }
		.lane { grid-column: 1 / -1; grid-row: 2; height: 1.5rem; }
		.lane i { inset-block: 0; }
		.lane b { top: 4px; }
		.lane em { top: 0; }
		.detail { padding-left: 0; }
	}

	@media print {
		.row { display: block; padding: 0.6rem 0 0; }
		.detail { display: block; visibility: visible; opacity: 1; padding: 0; }
		.inner > :last-child { padding-bottom: 0.8rem; }
		h3 + ul > li { break-inside: avoid; }
		h3 { break-after: avoid; }
	}
</style>
