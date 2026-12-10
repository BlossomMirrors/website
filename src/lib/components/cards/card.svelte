<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';
	import SmartLink from '$lib/components/elements/smart-link.svelte';
	import { Card } from '$lib/components/ui/card';

	let {
		href,
		class: className,
		children
	}: { href?: string; class?: string; children: Snippet } = $props();
</script>

{#if href}
	<div class="h-full">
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
	<Card class={cn('gap-0', className)}>
		{@render children()}
	</Card>
{/if}
