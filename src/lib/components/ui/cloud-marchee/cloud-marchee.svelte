<script lang="ts">
	import { cn, type WithElementRef } from "$lib/utils";
	import type { HTMLAttributes } from "svelte/elements";
	import clouds from "$lib/assets/clouds.png";

	let {
		ref = $bindable(null),
		class: className,
		speed = 60,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & { speed?: number } = $props();

	let width = $state(0);
	let size = $state<ResizeObserverSize[]>();
	const itemWidth = $derived.by(() => {
		const natural = size?.[0]?.inlineSize ?? 0;
		return natural > 0 ? Math.ceil(natural * devicePixelRatio) / devicePixelRatio : 0;
	});
	const count = $derived(itemWidth > 0 ? Math.max(1, Math.ceil(width / itemWidth)) : 1);
	const duration = $derived(itemWidth > 0 ? `${(count * itemWidth) / speed}s` : undefined);
</script>

<div
	bind:this={ref}
	bind:clientWidth={width}
	data-slot="cloud-marchee"
	class={cn(
		"relative flex items-center overflow-hidden rounded-marketing bg-marketing-primary py-4.5 font-display text-8xl font-semibold text-marketing-secondary uppercase",
		className
	)}
	{...restProps}
>
	<div
		class="pointer-events-none absolute inset-y-0 left-0 flex w-max animate-clouds items-center opacity-70 [image-rendering:pixelated] *:max-w-none motion-reduce:animate-none"
	>
		<img src={clouds} alt="" />
		<img src={clouds} alt="" />
	</div>
	<div
		class="relative flex w-max animate-marquee motion-reduce:animate-none"
		style:animation-duration={duration}
	>
		{#each { length: count * 2 }, i (i)}
			<div
				class="flex shrink-0"
				style:width={itemWidth ? `${itemWidth}px` : undefined}
				inert={i > 0}
			>
				<div
					bind:borderBoxSize={size}
					class="flex shrink-0 items-center gap-6 pr-6 *:[svg]:size-[0.9em] *:[svg]:shrink-0"
				>
					{@render children?.()}
				</div>
			</div>
		{/each}
	</div>
</div>
