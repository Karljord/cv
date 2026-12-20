/** Draws Värmland-style layered forest ridges as SVG paths. Deterministic, so server and client agree. */
export const W = 1600;
export const H = 320;

type Ridge = { base: number; swell: number; phase: number; trees: number; step: number };

const height = (x: number, r: Ridge) =>
	r.base +
	r.swell * Math.sin(x / 260 + r.phase) +
	r.swell * 0.45 * Math.sin(x / 97 + r.phase * 2.3);

/** Repeatable pseudo-random number in [0, 1). */
const noise = (n: number) => {
	const s = Math.sin(n * 127.1) * 43758.5453;
	return s - Math.floor(s);
};

export function ridge(r: Ridge) {
	let d = `M0 ${H}V${height(0, r).toFixed(1)}`;
	for (let x = 0, i = 0; x < W; i++) {
		const w = r.step * (0.6 + 0.8 * noise(i + r.phase * 10));
		const tip = r.trees * (0.35 + 0.65 * noise(i * 3.7 + r.phase));
		const next = Math.min(x + w, W);
		d += `L${((x + next) / 2).toFixed(1)} ${(height((x + next) / 2, r) - tip).toFixed(1)}L${next.toFixed(1)} ${height(next, r).toFixed(1)}`;
		x = next;
	}
	return `${d}V${H}Z`;
}

export type Point = [number, number];

/** A soft curve through a list of points. */
export function smooth(p: Point[]) {
	const f = (n: number) => Math.round(n * 10) / 10;
	let d = `M${f(p[0][0])} ${f(p[0][1])}`;
	for (let i = 1; i < p.length - 1; i++) d += `Q${f(p[i][0])} ${f(p[i][1])} ${f((p[i][0] + p[i + 1][0]) / 2)} ${f((p[i][1] + p[i + 1][1]) / 2)}`;
	const last = p[p.length - 1];
	return `${d}L${f(last[0])} ${f(last[1])}`;
}

const shapes = {
	far: { base: 136, swell: 34, phase: 0.6, trees: 0, step: 40 },
	mid: { base: 192, swell: 28, phase: 2.4, trees: 7, step: 9 },
	near: { base: 226, swell: 22, phase: 4.1, trees: 15, step: 11 },
	front: { base: 278, swell: 14, phase: 5.5, trees: 36, step: 15 }
};

export const ridges = [
	{ fill: '#93b3b3', d: ridge(shapes.far) },
	{ fill: '#5f8e8b', d: ridge(shapes.mid) },
	{ fill: '#2f6258', d: ridge(shapes.near) },
	{ fill: '#0a231c', d: ridge(shapes.front) }
];
