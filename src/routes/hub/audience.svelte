<script lang="ts">
	import { PixelTrail } from '$lib/components/ui/pixel-trail';
	import FeatureSection from '$lib/components/page/feature-section.svelte';
	import glyphField from '$lib/assets/marketing/glyph-field.png';
	import glyphTrail from '$lib/assets/marketing/glyph-trail.png';
	import * as m from '$lib/paraglide/messages';

	const audiences = [
		{ title: m.hub_audience1_title(), body: m.hub_audience1_body() },
		{ title: m.hub_audience2_title(), body: m.hub_audience2_body() },
		{ title: m.hub_audience3_title(), body: m.hub_audience3_body() },
		{ title: m.hub_audience4_title(), body: m.hub_audience4_body() }
	];
</script>

<FeatureSection title={m.hub_audience_h2()}>
	<div class="grid gap-4 md:grid-cols-2">
		{#each audiences as { title, body }, i (title)}
			{#if i === 0 || i === 3}
				<PixelTrail
					pixelClass="bg-marketing-secondary"
					class="flex min-h-64 flex-col justify-end gap-3 rounded-marketing bg-marketing-primary p-6 text-marketing-secondary"
				>
					<img src={i === 0 ? glyphField : glyphTrail} alt="" class="absolute top-6 right-6 w-40 max-sm:hidden" />
					<p class="font-display text-4xl leading-none font-semibold uppercase">{title}</p>
					<p class="max-w-md">{body}</p>
				</PixelTrail>
			{:else}
				<div
					class="flex min-h-64 flex-col justify-end gap-3 rounded-marketing border border-border bg-linear-to-b from-card to-marketing-primary/15 p-6"
				>
					<p class="font-display text-4xl leading-none font-semibold uppercase">{title}</p>
					<p class="max-w-md text-muted-foreground">{body}</p>
				</div>
			{/if}
		{/each}
	</div>
</FeatureSection>
