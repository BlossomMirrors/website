<script lang="ts">
	import type { Tooltip as TooltipPrimitive } from "bits-ui";
	import IconVolume from "@tabler/icons-svelte/icons/volume";
	import { AppIcon } from "$lib/components/ui/app-icon";
	import { ArcAppState } from "$lib/components/ui/arc-app";
	import * as Tooltip from "$lib/components/ui/tooltip";
	import { cn } from "$lib/utils";

	let {
		ref = $bindable(null),
		id,
		icon,
		label,
		description,
		running = false,
		active = false,
		minimized = false,
		audio = false,
		badge,
		class: className,
		...restProps
	}: Omit<TooltipPrimitive.TriggerProps, "children" | "child" | "id"> & {
		id?: string;
		icon?: string;
		label?: string;
		description?: string;
		running?: boolean;
		active?: boolean;
		minimized?: boolean;
		audio?: boolean;
		badge?: string | number;
	} = $props();

	const arc = new ArcAppState(
		() => id ?? "",
		() => undefined
	);

	await arc.promise;

	const name = $derived(label ?? arc.name);
	const summary = $derived(description ?? arc.app?.summary);
</script>

<Tooltip.Root>
	<Tooltip.Trigger
		bind:ref
		data-slot="desktop-app"
		data-active={active || undefined}
		aria-label={name}
		class={cn(
			"group/app relative flex h-full w-16 shrink-0 cursor-default items-center justify-center",
			className
		)}
		{...restProps}
	>
		<AppIcon
			src={icon ?? arc.icon}
			onerror={icon ? undefined : arc.iconError}
			{badge}
			badgeSide={audio ? "bottom" : "top"}
			class="size-9.5 transition-[filter] duration-150 group-hover/app:brightness-125"
		/>
		{#if audio}
			<IconVolume class="absolute top-2.5 right-1.5 size-3.5" />
		{/if}
		{#if active || running || minimized}
			<span
				class={cn(
					"absolute bottom-0.5 h-1 rounded-full",
					active
						? "w-15 bg-primary-300"
						: minimized
							? "w-13 bg-foreground/20"
							: "w-15 bg-foreground/40"
				)}
			></span>
		{/if}
	</Tooltip.Trigger>
	<Tooltip.Content
		sideOffset={1}
		arrowClasses="hidden"
		class="max-w-75 flex-col items-start gap-0 rounded-2xl border border-foreground/15 bg-surface-high/80 p-4 text-foreground shadow-md backdrop-blur-lg backdrop-saturate-[1.7]"
	>
		<span class="text-md">{name}</span>
		{#if summary}
			<span class="text-sm opacity-75">{summary}</span>
		{/if}
	</Tooltip.Content>
</Tooltip.Root>
