<script lang="ts">
	import { Card } from "$lib/components/ui/card";
	import { Button } from "$lib/components/ui/button";
	import { cn } from "$lib/utils";
	import type { Snippet } from "svelte";

	let {
		title,
		children,
		description,
		buttonlabel,
		buttonhref,
		class: className,
	}: {
		title: string;
		children?: Snippet;
		description?: string;
		buttonlabel?: string;
		buttonhref?: string;
		class?: string;
	} = $props();
</script>

<Card class={cn("w-full max-w-xs gap-0 p-0 shadow-xl", className)}>
	<div class="flex items-center justify-between border-b border-border p-2 px-3">
		<span class="text-xs font-semibold text-text-tertiary">{title}</span>
		<div class="flex gap-2">
			{#each { length: 3 }}
				<div class="h-3 w-3 rounded-xs bg-text-tertiary/10 dark:bg-text-tertiary/20"></div>
			{/each}
		</div>
	</div>
	<div>
		{#if children}
			<div class="p-6">
				{@render children()}
			</div>
		{:else}
			<div class="p-6">
				{description}
			</div>
		{/if}
		{#if buttonlabel && buttonhref}
			<div class="border-t border-border p-3">
				<Button href={buttonhref} class="w-full">
					{buttonlabel}
				</Button>
			</div>
		{/if}
	</div>
</Card>
