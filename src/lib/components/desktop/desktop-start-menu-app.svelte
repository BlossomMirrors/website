<script lang="ts">
	import { AppIcon } from "$lib/components/ui/app-icon";
	import { ArcAppState } from "$lib/components/ui/arc-app";
	import { cn, type WithElementRef } from "$lib/utils";
	import type { HTMLButtonAttributes } from "svelte/elements";
	import { useDesktop } from "./context.svelte.js";

	let {
		ref = $bindable(null),
		id,
		icon,
		label,
		class: className,
		onclick,
		...restProps
	}: WithElementRef<Omit<HTMLButtonAttributes, "children" | "id">> & {
		id?: string;
		icon?: string;
		label?: string;
	} = $props();

	const desktop = useDesktop();
	const arc = new ArcAppState(
		() => id ?? "",
		() => undefined
	);

	await arc.promise;

	const name = $derived(label ?? arc.name);
</script>

<button
	bind:this={ref}
	type="button"
	data-slot="desktop-start-menu-app"
	class={cn(
		"flex min-w-0 cursor-default flex-col items-center gap-1 rounded-sm px-1 py-2 text-sm transition-colors hover:bg-primary-300/15",
		className
	)}
	onclick={(event) => {
		desktop.startMenuOpen = false;
		onclick?.(event);
	}}
	{...restProps}
>
	<AppIcon src={icon ?? arc.icon} onerror={icon ? undefined : arc.iconError} class="size-14" />
	<span class="line-clamp-2 w-full text-center">{name}</span>
</button>
