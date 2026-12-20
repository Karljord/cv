<script lang="ts">
	import { areas, ui, type Lang } from '#lib/cv.ts';

	/** One sentence whose ending rolls like a drum, in step with the map. */
	let { lang, turn }: { lang: Lang; turn: number } = $props();
	const n = areas.length;
</script>

<p class="sr">{ui.rollLead[lang]} {areas.map((a) => a.roll[lang]).join(', ')}.</p>
<div class="roll no-print" aria-hidden="true">
	<span>{ui.rollLead[lang]}</span>
	<div class="drum">
		{#each areas as a, i (a.id)}<b class="at{(i - turn + n) % n}">{a.roll[lang]}.</b>{/each}
	</div>
</div>

<style>
	.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
	.roll { margin-top: 1.9rem; font-size: clamp(1.35rem, 2.6vw, 1.75rem); font-weight: 600; line-height: 1.25; letter-spacing: -0.02em; }
	.roll > span { display: block; }
	.drum { position: relative; height: 2.7em; }
	b { position: absolute; left: 0; top: 0; font-weight: 600; white-space: nowrap; color: var(--ink); opacity: 0; transform-origin: 0 50%; transition: transform 1.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 1.2s, color 1.2s; }
	/* Each step further round the drum sits lower, flatter and fainter. Only the next one shows, the rest are out of sight. */
	.at0 { color: #005a37; opacity: 1; }
	.at1 { transform: translateY(1.3em) scaleY(0.88); opacity: 0.34; }
	.at2 { transform: translateY(2.35em) scaleY(0.62); }
	.at3 { transform: translateY(3em) scaleY(0.3); }
	.at4 { transform: translateY(-1.1em) scaleY(0.7); }
</style>
