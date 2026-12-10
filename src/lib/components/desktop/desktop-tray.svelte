<script lang="ts" module>
	import type { Component, SvelteComponent } from "svelte";
	import IconBell from "@tabler/icons-svelte/icons/bell";
	import IconBluetooth from "@tabler/icons-svelte/icons/bluetooth";
	import IconChevronUp from "@tabler/icons-svelte/icons/chevron-up";
	import IconNetwork from "@tabler/icons-svelte/icons/network";
	import IconSun from "@tabler/icons-svelte/icons/sun";
	import IconVolume from "@tabler/icons-svelte/icons/volume";

	export type TrayIcon = Component<{ class?: string }> | typeof SvelteComponent<{ class?: string }>;

	export const trayIcons: TrayIcon[] = [
		IconChevronUp,
		IconBell,
		IconBluetooth,
		IconSun,
		IconVolume,
		IconNetwork,
	];
</script>

<script lang="ts">
	import { cn, type WithElementRef } from "$lib/utils";
	import type { HTMLAttributes } from "svelte/elements";

	let {
		ref = $bindable(null),
		icons = trayIcons,
		class: className,
		...restProps
	}: WithElementRef<Omit<HTMLAttributes<HTMLDivElement>, "children">> & {
		icons?: TrayIcon[];
	} = $props();
</script>

<div
	bind:this={ref}
	data-slot="desktop-tray"
	class={cn("ms-auto hidden h-full shrink-0 items-center @xl/desktop:flex", className)}
	{...restProps}
>
	{#each icons as Icon, index (index)}
		<span class="flex h-full w-7.5 items-center justify-center">
			<Icon class="size-4.5" />
		</span>
	{/each}
</div>
