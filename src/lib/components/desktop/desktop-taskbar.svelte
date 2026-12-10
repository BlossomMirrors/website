<script lang="ts">
	import { cn, type WithElementRef } from "$lib/utils";
	import type { HTMLAttributes } from "svelte/elements";

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<div
	bind:this={ref}
	data-slot="desktop-taskbar"
	class={cn(
		"absolute inset-x-2 bottom-2 z-20 flex h-12 items-center overflow-hidden rounded-full border border-foreground/15 bg-surface-base/80 pr-3 pl-1.25 backdrop-blur-lg backdrop-saturate-[1.7]",
		className
	)}
	{...restProps}
>
	{@render children?.()}
</div>
