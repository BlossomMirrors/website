<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import Section from '$lib/components/page/section.svelte';
	import FeatureList from '$lib/components/cards/feature-list.svelte';
	import type { Feature } from '$lib/components/cards/feature-card.svelte';

	const audiences: Feature[] = [
		{ title: m.hub_audience1_title(), body: m.hub_audience1_body() },
		{ title: m.hub_audience2_title(), body: m.hub_audience2_body() },
		{ title: m.hub_audience3_title(), body: m.hub_audience3_body() },
		{ title: m.hub_audience4_title(), body: m.hub_audience4_body() }
	];
</script>

<Section title={m.hub_audience_h2()}>
	<FeatureList items={audiences} cols={2} />
</Section>
