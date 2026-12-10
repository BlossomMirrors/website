<script lang="ts">
	import { cn } from '$lib/utils';
	import { reveal } from '$lib/actions/reveal';
	import type { Feature } from './feature-card.svelte';

	let {
		items,
		cols = 3,
		class: className
	}: { items: Pick<Feature, 'icon' | 'title' | 'body'>[]; cols?: 2 | 3; class?: string } = $props();
</script>

<ul class={cn('grid gap-x-12 gap-y-14 sm:grid-cols-2', cols === 3 && 'lg:grid-cols-3', className)}>
	{#each items as item, i (item.title)}
		<li class="flex flex-col gap-3" use:reveal={(i % cols) * 70}>
			{#if item.icon}
				<item.icon class="mb-1 size-6 text-text-tertiary" strokeWidth={1.5} />
			{/if}
			<h3 class="font-serif text-2xl">{item.title}</h3>
			<p class="leading-relaxed text-muted-foreground">{item.body}</p>
		</li>
	{/each}
</ul>
