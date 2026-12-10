<script lang="ts">
	import { cn } from "$lib/utils";
	import { Button } from "$lib/components/ui/button";
	import { AppIcon } from "$lib/components/ui/app-icon";
	import IconRosetteDiscountCheckFilled from "@tabler/icons-svelte/icons/rosette-discount-check-filled";
	import { ArcAppState, arcIcon, type ArcAppProps } from "./arc-app-state.svelte.js";

	let {
		id,
		lang,
		label = "Open in Arc Store",
		class: className,
		children,
		...restProps
	}: ArcAppProps = $props();

	const arc = new ArcAppState(
		() => id,
		() => lang
	);

	await arc.promise;

	const name = $derived(arc.name);
</script>

<div
	data-slot="arc-app"
	data-variant="row"
	class={cn("flex w-full items-center gap-3 py-2 text-sm", className)}
	{...restProps}
>
	<AppIcon src={arc.icon} onerror={arc.iconError} class="size-10" />
	<div class="min-w-0 flex-1">
		<p class="flex items-center gap-1 font-semibold">
			<span class="truncate">
				{#if children}{@render children()}{:else}{name}{/if}
			</span>
			{#if arc.app?.verified}
				<IconRosetteDiscountCheckFilled class="size-3.5 shrink-0 text-primary" />
			{/if}
		</p>
		{#if arc.app?.summary}
			<p class="truncate text-xs text-muted-foreground">{arc.app.summary}</p>
		{/if}
	</div>
	<Button
		size="sm"
		variant="primary"
		class="shrink-0"
		onclick={arc.open}
		aria-label="{label}: {name}"
	>
		<img src={arcIcon} alt="" class="size-4" />
		<span class="max-sm:sr-only">{label}</span>
	</Button>
</div>
