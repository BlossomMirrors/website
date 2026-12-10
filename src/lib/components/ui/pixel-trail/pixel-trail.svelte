<script lang="ts">
	import { cn, type WithElementRef } from "$lib/utils";
	import type { ClassValue } from "clsx";
	import type { HTMLAttributes } from "svelte/elements";
	import { MediaQuery } from "svelte/reactivity";

	let {
		ref = $bindable(null),
		class: className,
		pixelClass,
		pixelSize = 20,
		fadeDuration = 500,
		delay = 0,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		pixelClass?: ClassValue;
		pixelSize?: number;
		fadeDuration?: number;
		delay?: number;
	} = $props();

	const reducedMotion = new MediaQuery("prefers-reduced-motion: reduce");

	let grid = $state<HTMLDivElement | null>(null);
	let width = $state(0);
	let height = $state(0);
	const columns = $derived(Math.ceil(width / pixelSize));
	const rows = $derived(Math.ceil(height / pixelSize));

	function flash(e: PointerEvent) {
		if (!grid || reducedMotion.current) return;
		const rect = grid.getBoundingClientRect();
		const column = Math.floor((e.clientX - rect.left) / pixelSize);
		const row = Math.floor((e.clientY - rect.top) / pixelSize);
		if (column < 0 || column >= columns || row < 0 || row >= rows) return;
		const pixel = grid.children[row * columns + column];
		if (!pixel) return;
		for (const animation of pixel.getAnimations()) animation.cancel();
		pixel.animate([{ opacity: 1 }, { opacity: 0 }], {
			duration: fadeDuration,
			delay,
			fill: "backwards",
		});
	}

	$effect(() => {
		const area = ref;
		if (!area) return;
		area.addEventListener("pointermove", flash);
		return () => area.removeEventListener("pointermove", flash);
	});
</script>

<div
	bind:this={ref}
	data-slot="pixel-trail"
	class={cn("relative isolate overflow-hidden", className)}
	{...restProps}
>
	<div
		bind:this={grid}
		bind:clientWidth={width}
		bind:clientHeight={height}
		aria-hidden="true"
		class="pointer-events-none absolute inset-0 -z-10 grid"
		style:grid-template-columns="repeat({columns}, {pixelSize}px)"
		style:grid-auto-rows="{pixelSize}px"
	>
		{#each { length: rows * columns }, i (i)}
			<div class={cn("bg-primary opacity-0", pixelClass)}></div>
		{/each}
	</div>
	{@render children?.()}
</div>
