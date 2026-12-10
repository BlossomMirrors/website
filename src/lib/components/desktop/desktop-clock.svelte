<script lang="ts">
	import { browser } from "$app/environment";
	import { getLocale } from "$lib/paraglide/runtime";
	import { cn, type WithElementRef } from "$lib/utils";
	import type { HTMLAttributes } from "svelte/elements";

	let {
		ref = $bindable(null),
		locale,
		class: className,
		...restProps
	}: WithElementRef<Omit<HTMLAttributes<HTMLDivElement>, "children">> & {
		locale?: string;
	} = $props();

	const lang = $derived(locale ?? (browser ? document.documentElement.lang : getLocale()));

	let now = $state(new Date());

	$effect(() => {
		now = new Date();
		const interval = setInterval(() => (now = new Date()), 1000);
		return () => clearInterval(interval);
	});
</script>

<div
	bind:this={ref}
	data-slot="desktop-clock"
	class={cn(
		"ms-auto flex shrink-0 flex-col items-end ps-3 leading-none @xl/desktop:ms-0",
		className
	)}
	{...restProps}
>
	<span class="text-sm font-semibold tabular-nums">
		{now.toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit" })}
	</span>
	<span class="text-xs opacity-60">
		{now.toLocaleDateString(lang, { weekday: "short", day: "numeric", month: "long" })}
	</span>
</div>
