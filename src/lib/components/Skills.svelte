<script lang="ts">
	import { resolve } from '$app/paths';
	import { blocks, person, ui, type Lang } from '#lib/cv.ts';
	import { systems } from '#lib/diagram.ts';

	let { lang }: { lang: Lang } = $props();
</script>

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

		<a class="more no-print" href={resolve(lang === 'sv' ? 'sv/platform/' : 'platform/')}>{ui.diagramLink[lang]}</a>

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

	.more { display: inline-block; margin-top: 2.5rem; padding-block: 0.5rem; font-size: 1.1rem; font-weight: 600; text-decoration-color: var(--copper); text-underline-offset: 0.3em; }

	.next { margin-top: 2.5rem; padding-top: 1.25rem; border-top: 1px solid var(--line); font-size: 1.15rem; }

	@media (max-width: 60rem) { .blocks { grid-template-columns: 1fr; max-width: 38rem; } }
	@media print {
		.blocks { grid-template-columns: repeat(3, 1fr); max-width: none; gap: 1.5rem; margin-top: 1rem; }
		h3 { font-size: 1.15rem; }
		.next { margin-top: 1rem; padding-top: 0.6rem; font-size: 1rem; }
		.sys { margin-top: 0.6rem; }
	}
</style>
