<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import FeatureSection from '$lib/components/page/feature-section.svelte';
	import Plate from '$lib/components/panels/plate.svelte';
	import WindowControlsShowcase from '$lib/components/desktop/window-controls-showcase.svelte';
</script>

<FeatureSection
	align="right"
	title={[m.design_header1(), m.design_header2()]}
	body={m.design_description()}
>
	<Plate tone="sky" drift={false} class="sm:aspect-[4/3] lg:aspect-[4/3]">
		<!-- Runs past the bottom edge of the plate -->
		<div
			class="absolute top-[16%] -bottom-8 left-1/2 w-[min(90%,38rem)] -translate-x-1/2 drop-shadow-2xl"
		>
			<WindowControlsShowcase />
		</div>
	</Plate>
	<p class="mt-3 text-center text-xs text-muted-foreground">{m.design_hint()}</p>
</FeatureSection>
