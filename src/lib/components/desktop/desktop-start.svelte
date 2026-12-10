<script lang="ts" module>
	import blossomMark from "$lib/assets/blossom/logo-mono.svg";
</script>

<script lang="ts">
	import { cn, type WithElementRef } from "$lib/utils";
	import type { HTMLButtonAttributes } from "svelte/elements";
	import { useDesktop } from "./context.svelte.js";

	let {
		ref = $bindable(null),
		logo = blossomMark,
		label = "Start",
		class: className,
		onclick,
		...restProps
	}: WithElementRef<Omit<HTMLButtonAttributes, "children">> & {
		logo?: string;
		label?: string;
	} = $props();

	const desktop = useDesktop();
</script>

<button
	bind:this={ref}
	type="button"
	data-slot="desktop-start"
	aria-label={label}
	aria-expanded={desktop.startMenuOpen}
	class={cn(
		"me-1 flex h-full w-9.5 shrink-0 cursor-default items-center justify-center",
		className
	)}
	onclick={(event) => {
		desktop.startMenuOpen = !desktop.startMenuOpen;
		onclick?.(event);
	}}
	{...restProps}
>
	<span
		class="size-8 bg-current mask-contain mask-center mask-no-repeat"
		style:mask-image={`url("${logo}")`}
	></span>
</button>
