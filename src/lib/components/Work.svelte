<script lang="ts">
	import { cases, ui, type Lang } from '#lib/cv.ts';

	let { lang, onopen }: { lang: Lang; onopen: (entryId: string) => void } = $props();
</script>

<!-- Not in the PDF: the timeline is expanded there and says the same. -->
<section class="section no-print" id="work">
	<div class="wrap">
		<h2 data-station>{ui.work[lang]}</h2>
		{#each cases as c (c.entry)}
			<article>
				<h3>{c.title[lang]}</h3>
				<dl>
					<div><dt>{ui.before[lang]}</dt><dd>{c.before[lang]}</dd></div>
					<div><dt>{ui.did[lang]}</dt><dd>{c.did[lang]}</dd></div>
					<div><dt>{ui.after[lang]}</dt><dd>{c.after[lang]}</dd></div>
				</dl>
				<a href="#{c.entry}" aria-label="{ui.details[lang]}: {c.title[lang]}" onclick={(e) => { e.preventDefault(); onopen(c.entry); }}>{ui.details[lang]}</a>
			</article>
		{/each}
	</div>
</section>

<style>
	article { margin-top: 2rem; padding-top: 1.75rem; border-top: 1px solid var(--line); }
	h2 + article { margin-top: 2.25rem; }
	h3 { font-size: 1.45rem; font-weight: 700; }
	dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem 3.5rem; margin: 1.1rem 0 0; }
	dt { font-weight: 600; color: var(--spruce); }
	dd { margin: 0.25rem 0 0; }
	a { display: inline-block; margin-top: 0.75rem; padding-block: 0.4rem; font-weight: 600; text-underline-offset: 0.25em; }
	@media (max-width: 60rem) { dl { grid-template-columns: 1fr; max-width: 38rem; } }
</style>
