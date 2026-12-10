<script lang="ts" module>
	function hostname(url: string) {
		try {
			return new URL(url).hostname.replace(/^www\./, "");
		} catch {
			return url;
		}
	}
</script>

<script lang="ts">
	import { cn } from "$lib/utils";
	import { Button } from "$lib/components/ui/button";
	import { Badge } from "$lib/components/ui/badge";
	import { AppIcon } from "$lib/components/ui/app-icon";
	import IconRosetteDiscountCheckFilled from "@tabler/icons-svelte/icons/rosette-discount-check-filled";
	import { ArcAppState, arcIcon, type ArcAppProps } from "./arc-app-state.svelte.js";

	let {
		id,
		lang,
		label = "Open in Arc Store",
		proprietaryLabel = "Proprietary",
		class: className,
		children,
		...restProps
	}: ArcAppProps & { proprietaryLabel?: string } = $props();

	const arc = new ArcAppState(
		() => id,
		() => lang
	);

	await arc.promise;

	const proprietary = $derived(/proprietary/i.test(arc.app?.license ?? ""));
	const adult = $derived(arc.app?.content_rating?.includes("18") ?? false);
</script>

<div
	data-slot="arc-app"
	data-variant="card"
	class={cn(
		"flex w-full flex-col overflow-hidden rounded-lg border border-border bg-card text-sm text-card-foreground shadow-md",
		className
	)}
	{...restProps}
>
	<div class="flex flex-col gap-4 p-4">
		<div class="flex items-start gap-4">
			<AppIcon src={arc.icon} onerror={arc.iconError} class="size-14" />
			<div class="min-w-0 flex-1">
				<p class="truncate text-base font-semibold">
					{#if children}{@render children()}{:else}{arc.name}{/if}
				</p>
				{#if arc.app?.developer_name}
					<p class="flex items-center gap-1 text-xs text-muted-foreground">
						<span class="truncate">{arc.app.developer_name}</span>
						{#if arc.app.verified}
							<IconRosetteDiscountCheckFilled class="size-3.5 shrink-0 text-primary" />
						{/if}
					</p>
				{/if}
				{#if arc.app?.summary}
					<p class="mt-1 line-clamp-2 text-foreground/80">{arc.app.summary}</p>
				{/if}
			</div>
		</div>

		{#if arc.app?.license || arc.app?.content_rating || arc.app?.homepage_url}
			<div class="flex items-center justify-between">
				<div class="flex items-center gap-1.5">
					{#if arc.app.license}
						<Badge variant={proprietary ? "destructive" : "outline"}>
							{proprietary ? proprietaryLabel : arc.app.license}
						</Badge>
					{/if}
					{#if arc.app.content_rating}
						<Badge variant={adult ? "destructive" : "outline"}>{arc.app.content_rating}</Badge>
					{/if}
				</div>
				{#if arc.app.homepage_url}
					<Button href={arc.app.homepage_url} variant="link" size="xs" class="ml-1 min-w-0">
						<span class="truncate">{hostname(arc.app.homepage_url)}</span>
					</Button>
				{/if}
			</div>
		{/if}
	</div>

	<div class="mt-auto border-t border-border p-3">
		<Button class="w-full" onclick={arc.open} aria-label="{label}: {arc.name}">
			<img src={arcIcon} alt="" class="size-4" />
			{label}
		</Button>
	</div>
</div>
