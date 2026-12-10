<script lang="ts">
	import { cn } from '$lib/utils';

	// A pixel-art street of shops, offices, a town hall and a school, drawn on a grid of
	// 1-unit pixels in the white of the InnoRocket deck. Windows are cut out in the banner
	// blue, and the white specks inside them are the computers Hub looks after.
	let { class: className }: { class?: string } = $props();

	type Rect = [x: number, y: number, w: number, h: number];
	type Tone = 'white' | 'blue' | 'screen' | 'back';

	const SEGMENT = 420;
	const HEIGHT = 56;
	const GROUND = 53;

	function shop(x: number, w: number, h: number, out: [Tone, Rect][]) {
		const top = GROUND - h;
		out.push(['white', [x, top, w, h]]);
		// Sign with a line of "lettering"
		out.push(['blue', [x + 3, top + 2, w - 6, 3]]);
		for (let i = x + 5; i < x + w - 5; i += 2) out.push(['white', [i, top + 3, 1, 1]]);
		// Striped awning
		for (let i = x + 1; i < x + w - 1; i += 2) out.push(['blue', [i, top + 7, 1, 3]]);
		// Shop window with a computer on the counter, and the door
		out.push(['blue', [x + 3, GROUND - 9, w - 12, 7]]);
		out.push(['screen', [x + 5, GROUND - 7, 3, 2]]);
		out.push(['screen', [x + 6, GROUND - 5, 1, 1]]);
		out.push(['blue', [x + w - 7, GROUND - 9, 4, 9]]);
	}

	function office(x: number, w: number, h: number, out: [Tone, Rect][], tone: Tone = 'white') {
		const top = GROUND - h;
		out.push([tone, [x, top, w, h]]);
		if (tone === 'back') return;
		let row = 0;
		for (let y = top + 3; y < GROUND - 9; y += 5, row++) {
			let col = 0;
			for (let cx = x + 2; cx + 2 <= x + w - 2; cx += 4, col++) {
				out.push(['blue', [cx, y, 2, 3]]);
				// Some windows have a lit screen
				if ((row * 3 + col + x) % 4 === 0) out.push(['screen', [cx, y + 1, 2, 1]]);
			}
		}
		out.push(['blue', [x + Math.floor(w / 2) - 2, GROUND - 6, 4, 6]]);
	}

	function townHall(x: number, w: number, h: number, out: [Tone, Rect][]) {
		const top = GROUND - h;
		const mid = x + Math.floor(w / 2);
		// Stepped pediment, flag on top
		for (let j = 0; j < 6; j++) out.push(['white', [mid - 1 - j * 3, top - 6 + j, 2 + j * 6, 1]]);
		out.push(['white', [mid, top - 13, 1, 7]]);
		out.push(['white', [mid + 1, top - 13, 5, 3]]);
		out.push(['white', [x, top, w, h]]);
		// Columns with windows between them
		for (let cx = x + 3; cx < x + w - 4; cx += 6) {
			out.push(['blue', [cx + 2, top + 4, 2, h - 9]]);
			out.push(['screen', [cx + 2, top + 8, 2, 1]]);
		}
		out.push(['blue', [x, GROUND - 2, w, 1]]);
		out.push(['blue', [mid - 3, GROUND - 7, 6, 7]]);
	}

	function school(x: number, w: number, h: number, out: [Tone, Rect][]) {
		const top = GROUND - h;
		const mid = x + Math.floor(w / 2);
		// Clock tower
		out.push(['white', [mid - 4, top - 9, 8, 9]]);
		out.push(['white', [mid - 2, top - 11, 4, 2]]);
		out.push(['blue', [mid - 2, top - 7, 4, 4]]);
		out.push(['white', [mid, top - 7, 1, 2]]);
		out.push(['white', [mid, top - 5, 2, 1]]);
		out.push(['white', [x, top, w, h]]);
		for (let cx = x + 2; cx + 3 <= x + w - 2; cx += 5) {
			out.push(['blue', [cx, top + 4, 3, 4]]);
			out.push(['screen', [cx + 1, top + 6, 1, 1]]);
			out.push(['blue', [cx, top + 10, 3, 4]]);
		}
		out.push(['blue', [mid - 2, GROUND - 6, 4, 6]]);
	}

	function tree(x: number, out: [Tone, Rect][]) {
		out.push(['white', [x + 1, GROUND - 11, 3, 1]]);
		out.push(['white', [x, GROUND - 10, 5, 5]]);
		out.push(['white', [x + 2, GROUND - 5, 1, 5]]);
	}

	function lamp(x: number, out: [Tone, Rect][]) {
		out.push(['white', [x, GROUND - 13, 1, 13]]);
		out.push(['white', [x - 1, GROUND - 14, 3, 1]]);
	}

	const rects: [Tone, Rect][] = [];
	// Skyline behind the street
	for (const [x, w, h] of [
		[4, 18, 40],
		[60, 22, 45],
		[118, 16, 36],
		[166, 24, 47],
		[214, 20, 38],
		[262, 20, 42],
		[312, 24, 34],
		[364, 18, 46]
	])
		office(x, w, h, rects, 'back');
	shop(0, 26, 20, rects);
	tree(28, rects);
	office(34, 20, 32, rects);
	shop(56, 28, 22, rects);
	lamp(88, rects);
	townHall(92, 36, 24, rects);
	tree(131, rects);
	school(138, 32, 20, rects);
	shop(174, 24, 18, rects);
	lamp(201, rects);
	office(205, 22, 30, rects);
	tree(231, rects);
	shop(238, 30, 19, rects);
	office(270, 18, 36, rects);
	lamp(291, rects);
	office(294, 28, 26, rects);
	shop(324, 24, 21, rects);
	tree(350, rects);
	office(357, 20, 40, rects);
	shop(379, 26, 17, rects);
	tree(408, rects);

	const fills: Record<Tone, string> = {
		white: 'fill-marketing-secondary',
		blue: 'fill-marketing-primary',
		screen: 'fill-marketing-secondary',
		back: 'fill-marketing-secondary/25'
	};

	// Enough segments for very wide screens; the sides are cropped on narrow ones
	const segments = [-1, 0, 1];
</script>

<svg
	viewBox="{-SEGMENT * 0.5} 0 {SEGMENT * 2} {HEIGHT}"
	preserveAspectRatio="xMidYMax slice"
	shape-rendering="crispEdges"
	aria-hidden="true"
	class={cn('pointer-events-none block w-full', className)}
>
	{#each segments as segment (segment)}
		<g transform="translate({segment * SEGMENT} 0)">
			{#each rects as [tone, [x, y, w, h]], i (i)}
				<rect {x} {y} width={w} height={h} class={fills[tone]} />
			{/each}
		</g>
	{/each}
	<!-- Pavement -->
	<rect x={-SEGMENT} y={GROUND} width={SEGMENT * 4} height={1} class="fill-marketing-secondary" />
	<rect
		x={-SEGMENT}
		y={GROUND + 1}
		width={SEGMENT * 4}
		height={HEIGHT - GROUND - 1}
		class="fill-marketing-secondary/40"
	/>
</svg>
