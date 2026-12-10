<script lang="ts" module>
	import type { IconComponent } from '$lib/components/elements/icon-tile.svelte';

	export type FeatureChipItem = {
		icon?: IconComponent;
		img?: string;
		label: string;
		done?: boolean;
	};
</script>

<script lang="ts">
	import Grid from '$lib/components/page/grid.svelte';
	import FeatureChip from './feature-chip.svelte';

	let {
		items,
		tone = 'primary',
		class: className
	}: {
		items: FeatureChipItem[];
		tone?: 'primary' | 'amber';
		class?: string;
	} = $props();
</script>

<Grid gap="sm" class={className}>
	{#each items as item (item.label)}
		<FeatureChip {...item} {tone} />
	{/each}
</Grid>
