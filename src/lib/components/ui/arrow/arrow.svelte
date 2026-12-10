<script lang="ts">
	import { getArrow } from "perfect-arrows";
	import type { SVGAttributes } from "svelte/elements";
	import { cn } from "$lib/utils";

	let {
		from,
		to,
		bow = 0.3,
		stretch = 0.5,
		flip = false,
		padStart = 0,
		padEnd = 0,
		headSize = 8,
		class: className,
		...restProps
	}: Omit<SVGAttributes<SVGSVGElement>, "from" | "to"> & {
		from: [number, number];
		to: [number, number];
		bow?: number;
		stretch?: number;
		flip?: boolean;
		padStart?: number;
		padEnd?: number;
		headSize?: number;
	} = $props();

	const [sx, sy, cx, cy, ex, ey, angle] = $derived(
		getArrow(from[0], from[1], to[0], to[1], {
			bow,
			stretch,
			flip,
			padStart,
			padEnd,
			straights: false,
		})
	);
</script>

<svg
	data-slot="arrow"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
	class={cn("pointer-events-none overflow-visible", className)}
	{...restProps}
>
	<path d="M{sx} {sy} Q{cx} {cy} {ex} {ey}" />
	<path
		d="M{-headSize} {-headSize * 0.625} L0 0 L{-headSize} {headSize * 0.625}"
		transform="translate({ex} {ey}) rotate({(angle * 180) / Math.PI})"
	/>
</svg>
