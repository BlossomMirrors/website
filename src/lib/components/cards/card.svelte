<script lang="ts">
	import { reveal as revealAction } from '$lib/actions/reveal';
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';
	import SmartLink from '$lib/components/elements/smart-link.svelte';
	import { Card } from '$lib/components/ui/card';

	let {
		href,
		reveal = false,
		class: className,
		children
	}: { href?: string; reveal?: number | false; class?: string; children: Snippet } = $props();

	let ref = $state<HTMLElement | null>(null);

	$effect(() => {
		if (!href && ref) return revealAction(ref, reveal)?.destroy;
	});
</script>

{#if href}
	<div class="h-full" use:revealAction={reveal}>
		<SmartLink {href} class="group block h-full">
			<Card
				class={cn(
					'h-full gap-0 transition-colors group-hover:border-primary/30 group-hover:bg-primary/3',
					className
				)}
			>
				{@render children()}
			</Card>
		</SmartLink>
	</div>
{:else}
	<Card bind:ref class={cn('gap-0', className)}>
		{@render children()}
	</Card>
{/if}
