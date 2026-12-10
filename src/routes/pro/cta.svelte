<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import CtaPanel from '$lib/components/panels/cta-panel.svelte';
	import { PixelTrail } from '$lib/components/ui/pixel-trail';
	import glyphField from '$lib/assets/marketing/glyph-field.png';
</script>

<CtaPanel title={m.pro_cta_h2()} body={m.pro_cta_body()} newsletter>
	{#snippet poster()}
		<PixelTrail
			pixelClass="bg-marketing-secondary"
			class="@container flex aspect-video flex-col justify-between rounded-marketing bg-marketing-primary p-6 text-marketing-secondary lg:aspect-auto lg:h-full lg:min-h-72"
		>
			<div class="flex justify-between gap-4 text-sm">
				<span>BlossomOS Pro</span>
				<span class="font-mono">Roadmap</span>
			</div>
			<img src={glyphField} alt="" class="absolute top-14 right-6 w-[30cqw]" />
			<div class="flex flex-col gap-2">
				<p class="font-display text-[18cqw] leading-none font-semibold">Q1 2027</p>
				<p>{m.pro_cta_poster()}</p>
			</div>
		</PixelTrail>
	{/snippet}
</CtaPanel>
