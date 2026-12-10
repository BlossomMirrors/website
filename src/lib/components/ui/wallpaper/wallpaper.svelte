<script lang="ts">
	import type { HTMLAttributes } from "svelte/elements";
	import { cn, type WithElementRef } from "$lib/utils";

	let {
		ref = $bindable(null),
		src,
		darkSrc,
		class: className,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		src?: string;
		darkSrc?: string;
	} = $props();
</script>

<div bind:this={ref} data-slot="wallpaper" class={cn("overflow-hidden", className)} {...restProps}>
	{#if src}
		<img {src} alt="" class={cn("size-full object-cover", darkSrc && "dark:hidden")} />
	{/if}
	{#if darkSrc}
		<img src={darkSrc} alt="" class="hidden size-full object-cover dark:block" />
	{/if}
</div>
