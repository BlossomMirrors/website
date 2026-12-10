<script lang="ts">
	import Grid, { type GridCols, type GridGap } from '$lib/components/page/grid.svelte';
	import FeatureCard, { type Feature, type FeatureCardSize } from './feature-card.svelte';

	let {
		items,
		cols = 2,
		gap = 'md',
		size = 'md',
		class: className
	}: {
		items: Feature[];
		cols?: GridCols;
		gap?: GridGap;
		size?: FeatureCardSize;
		class?: string;
	} = $props();
</script>

<Grid {cols} {gap} class={className}>
	{#each items as item (item.title)}
		<FeatureCard {...item} {size} />
	{/each}
</Grid>
