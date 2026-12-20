<script lang="ts">
	import { onMount } from 'svelte';
	import { smooth, type Point } from '#lib/landscape.ts';

	/**
	 * Klarälven: rises among the hills, bends past the first screen and runs down the page to the contact details,
	 * with data travelling along it. Decorative, measured from the layout once the page has loaded.
	 */
	let el: SVGSVGElement;
	let size = $state({ w: 0, h: 0 });
	let d = $state('');
	let stops = $state<{ x: number; y: number; to: number }[]>([]);
	/** From where to where the river shifts from pale to spruce green. */
	let hills = $state([0, 1]);
	/** Share of the river already drawn before scrolling. */
	let from = $state(0);

	function measure() {
		const page = el.parentElement!;
		const box = page.getBoundingClientRect();
		const y = (r: DOMRect) => r.top - box.top;
		const hero = page.querySelector('.hero')!.getBoundingClientRect();
		const land = page.querySelector('.land')!.getBoundingClientRect();
		// Layout position, unaffected by the headings' scroll-in animation.
		const heads = [...page.querySelectorAll<HTMLElement>('[data-station]')].map((h) => {
			let at = h.offsetHeight / 2;
			for (let n: HTMLElement | null = h; n && n !== page; n = n.offsetParent as HTMLElement | null) at += n.offsetTop;
			return { at, left: h.getBoundingClientRect().left };
		});
		const mail = page.querySelector('footer a')!.getBoundingClientRect();
		const w = box.width;
		const edge = heads[0].left - box.left;
		const bottom = y(hero) + hero.height;
		const roomy = edge > 72;
		const bank = roomy ? edge - 52 : edge * 0.33;
		const sway = roomy ? 15 : 2;

		// Upper river: small bends far away, wide ones up close.
		const scale = Math.max(w / 1600, land.height / 320);
		const top = bottom - 132 * scale;
		const mouth: Point = [edge + 6, bottom - 29];
		const bends = Array.from({ length: 41 }, (_, i) => {
			const t = i / 40;
			return {
				x: w / 2 + (mouth[0] - w / 2) * t ** 1.5 + w * -0.13 * Math.sin(t * Math.PI * 3) * t * (1 - t) * 2.2,
				y: top + (mouth[1] - top) * t ** 1.15
			};
		});
		// Lower river: meanders beside the text.
		const x = (at: number) => bank + sway * Math.sin((at - bottom) / 120);
		const end = mail.top - box.top + mail.height / 2;
		// After the last turn in the hills, take over where the river runs flattest and sweep down to the text in one curve.
		const slope = (i: number) => (bends[i + 1].y - bends[i].y) / Math.max(0.01, bends[i].x - bends[i + 1].x);
		let turn = 12;
		for (let i = turn; i < bends.length; i++) if (bends[i].x > bends[turn].x) turn = i;
		let flat = turn + 1;
		for (let i = flat; i < bends.length - 1 && bends[i + 1].x < bends[i].x; i++) if (slope(i) < slope(flat)) flat = i;
		const line: Point[] = bends.slice(0, flat + 1).map((b) => [b.x, b.y]);
		const b = bends[flat];
		const arrive = Math.max(0.32, (2 * (mouth[1] - b.y)) / (b.x - mouth[0]));
		// Where the two directions meet: steering both ends towards it keeps the curve bending one way.
		const run = (mouth[1] - b.y - arrive * (b.x - mouth[0])) / (slope(flat) - arrive);
		const meet: Point = [b.x - run, b.y + slope(flat) * run];
		for (let i = 1; i <= 16; i++) {
			const t = i / 16;
			const on = (k: 0 | 1, from: number) => {
				const c = [from + (meet[k] - from) * 0.65, mouth[k] + (meet[k] - mouth[k]) * 0.65];
				return (1 - t) ** 3 * from + 3 * (1 - t) ** 2 * t * c[0] + 3 * (1 - t) * t * t * c[1] + t ** 3 * mouth[k];
			};
			line.push([on(0, b.x), on(1, b.y)]);
		}

		// The bend beside the text: leaves in the direction the river arrives and eases into the first meander.
		const join = bottom + 150;
		const q = mouth;
		const p: Point = [q[0] + 1, q[1] - arrive];
		const step = Math.hypot(q[0] - p[0], q[1] - p[1]);
		const reach = (q[0] - x(join)) * 0.75;
		const c1: Point = [q[0] + ((q[0] - p[0]) / step) * reach, q[1] + ((q[1] - p[1]) / step) * reach];
		const c2: Point = [x(join) - (x(join + 1) - x(join)) * 90, join - 90];
		for (let i = 1; i <= 16; i++) {
			const t = i / 16;
			const on = (k: 0 | 1) => (1 - t) ** 3 * q[k] + 3 * (1 - t) ** 2 * t * c1[k] + 3 * (1 - t) * t * t * c2[k] + t ** 3 * [x(join), join][k];
			line.push([on(0), on(1)]);
		}
		const last = heads[heads.length - 1].at;
		const stop = roomy ? last : end;
		for (let at = join + 30; at < stop - 15; at += 30) line.push([x(at), at]);
		line.push([x(stop), stop]);
		if (roomy) {
			// From the last heading the river turns to the address in one even arc, leaving in the direction it arrives.
			const a: Point = [x(last), last];
			const z: Point = [edge - 14, end];
			const drop = (z[1] - a[1]) * 0.55;
			const c1: Point = [a[0] + (x(last + 1) - a[0]) * drop, a[1] + drop];
			const c2: Point = [z[0] - (z[0] - a[0]) * 0.55, z[1]];
			for (let i = 1; i <= 12; i++) {
				const t = i / 12;
				const on = (k: 0 | 1) => (1 - t) ** 3 * a[k] + 3 * (1 - t) ** 2 * t * c1[k] + 3 * (1 - t) * t * t * c2[k] + t ** 3 * z[k];
				line.push([on(0), on(1)]);
			}
		}

		size = { w, h: box.height };
		d = smooth(line);
		stops = heads.map(({ at }) => ({ x: x(at), y: at, to: roomy ? edge - 14 : x(at) }));
		hills = [top, bottom + 60];

		// Start filled past the first screen, so the fill never ends in plain view on load.
		const length = line.slice(1).map((b, i) => Math.hypot(b[0] - line[i][0], b[1] - line[i][1]));
		const total = length.reduce((a, b) => a + b, 0);
		const seen = line.findIndex((b) => b[1] > Math.max(window.innerHeight * 1.05, bottom + 60));
		from = length.slice(0, seen).reduce((a, b) => a + b, 0) / total;
	}

	onMount(() => {
		const watch = new ResizeObserver(measure);
		watch.observe(el.parentElement!);
		document.fonts.ready.then(measure);
		return () => watch.disconnect();
	});
</script>

<svg bind:this={el} class="river no-print" width={size.w} height={size.h} style:--from={1 - from} aria-hidden="true">
	{#if d}
		<linearGradient id="water" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={hills[0]} y2={hills[1]}>
			<stop offset="0" stop-color="#e6f5f0" /><stop offset="0.5" stop-color="#d3ede4" /><stop offset="1" stop-color="#62b8a0" />
		</linearGradient>
		<path class="bed" {d} />
		<g class="water">
			<path class="glow" {d} pathLength="1" />
			<path class="line" {d} pathLength="1" />
		</g>
		{#each stops as s (s.y)}
			<path class="branch" d="M{s.x} {s.y}H{s.to}" />
			<circle cx={s.x} cy={s.y} r="5" />
		{/each}
		<path class="data" {d} />
	{/if}
</svg>

<style>
	.river { position: absolute; inset: 0 auto auto 0; z-index: 0; pointer-events: none; overflow: hidden; }
	path { fill: none; stroke-linecap: round; }
	.bed { stroke: #7fa89b; stroke-width: 1.5; opacity: 0.55; }
	.line { stroke: url(#water); stroke-width: 2.5; }
	.glow { stroke: #62b8a0; stroke-width: 10; opacity: 0.2; }
	.branch { stroke: #62b8a0; stroke-width: 2; }
	circle { fill: #e08a3c; stroke: #f4f7f5; stroke-width: 1.5; }
	.data { stroke: #e08a3c; stroke-width: 6.5; stroke-dasharray: 0.1 279.9; animation: flow 5s linear infinite; }
	@keyframes flow { to { stroke-dashoffset: -280; } }

	/* The river fills as you scroll. */
	@supports (animation-timeline: scroll()) {
		@media (prefers-reduced-motion: no-preference) {
			.water path { stroke-dasharray: 1; animation: fill linear both; animation-timeline: scroll(root); }
		}
	}
	@keyframes fill { from { stroke-dashoffset: var(--from); } to { stroke-dashoffset: 0; } }
	@media (prefers-reduced-motion: reduce) { .data { display: none; } }
</style>
