<script lang="ts">
	import ImageOffIcon from '@lucide/svelte/icons/image-off';
	import * as m from '$lib/paraglide/messages';
	import { screenshots } from '$lib/screenshots';
	import Grid from '$lib/components/page/grid.svelte';
	import EmptyState from '$lib/components/elements/empty-state.svelte';
	import ScreenshotThumb from '$lib/components/media/screenshot-thumb.svelte';
	import { ImageViewer } from '$lib/components/ui/image-viewer';

	let index = $state<number | null>(null);

	const images = screenshots.map((shot) => ({
		src: shot.image.img.src,
		name: shot.name,
		credit: shot.credit
	}));

	const labels = {
		close: m.screenshots_close(),
		zoomIn: m.screenshots_zoom_in(),
		zoomOut: m.screenshots_zoom_out(),
		previous: m.screenshots_prev(),
		next: m.screenshots_next(),
		credit: (name: string) => m.screenshots_credit({ name })
	};
</script>

{#if screenshots.length === 0}
	<EmptyState icon={ImageOffIcon} text={m.screenshots_empty()} reveal={120} />
{:else}
	<Grid cols={3}>
		{#each screenshots as shot, i (shot.name)}
			<ScreenshotThumb {shot} reveal={i * 60} onclick={() => (index = i)} />
		{/each}
	</Grid>
{/if}

<ImageViewer {images} {labels} bind:index />
