<script lang="ts">
	import { AppIcon } from "$lib/components/ui/app-icon";
	import { ArcAppState } from "$lib/components/ui/arc-app";
	import { Button } from "$lib/components/ui/button";
	import { cn } from "$lib/utils";

	let {
		id,
		icon,
		lang,
		featured = false,
		installLabel,
	}: {
		id: string;
		icon?: string;
		lang?: string;
		featured?: boolean;
		installLabel: string;
	} = $props();

	const arc = new ArcAppState(
		() => id,
		() => lang
	);

	await arc.promise;

	const summary = $derived(arc.app?.summary);
</script>

<div
	data-slot="desktop-arc-app"
	class={cn(
		"flex items-center gap-3 rounded-sm transition-colors",
		featured
			? "bg-neutral-25/8 px-4 py-2 hover:bg-neutral-25/18"
			: "px-2 py-1.5 hover:bg-surface-high"
	)}
>
	<a
		href={arc.url}
		class={cn("flex min-w-0 flex-1 items-center gap-3", !featured && "cursor-default")}
	>
		<AppIcon
			src={icon ?? arc.icon}
			onerror={icon ? undefined : arc.iconError}
			class={featured ? "size-9.5" : "size-10"}
		/>
		<span class="flex min-w-0 flex-1 flex-col">
			<span class={cn("truncate", featured && "font-semibold")}>{arc.name}</span>
			{#if summary}
				<span class={cn("text-xs", featured ? "truncate opacity-75" : "line-clamp-2 opacity-70")}>
					{summary}
				</span>
			{/if}
		</span>
	</a>
	<Button
		href={arc.url}
		size="sm"
		variant={featured ? "ghost" : "primary"}
		class={cn(
			"shrink-0 cursor-default",
			featured && "bg-neutral-25/12 text-neutral-25 not-disabled:hover:bg-neutral-25/20"
		)}
	>
		{installLabel}
	</Button>
</div>
