<script lang="ts">
	import { PixelTrail } from '$lib/components/ui/pixel-trail';
	import glyphField from '$lib/assets/marketing/glyph-field.png';
	import glyphTrail from '$lib/assets/marketing/glyph-trail.png';
	import PixelStreet from '$lib/components/marketing/pixel-street.svelte';
	import * as m from '$lib/paraglide/messages';
</script>

<!-- Blue statement banner like the InnoRocket title slides, over a street full of businesses -->
<section class="@container/hub-hero relative mx-[calc(50%-50vw)] -mt-16 -mb-12 md:-mt-24 md:-mb-20">
	<PixelTrail
		pixelClass="bg-marketing-secondary"
		class="flex flex-col items-center overflow-hidden bg-marketing-primary px-4 pt-16 text-marketing-secondary md:pt-24"
	>
		<div
			class="grid w-full max-w-7xl items-center gap-10 md:px-4 lg:grid-cols-[1fr_auto] lg:gap-16"
		>
			<div class="flex flex-col gap-8">
				<h1
					class="font-display text-[13cqw] leading-[0.85] font-semibold whitespace-nowrap text-marketing-secondary uppercase not-italic md:text-[11cqw] lg:text-[8cqw] xl:text-[7rem]"
				>
					Blossom Hub
				</h1>
				<p class="text-2xl font-semibold text-marketing-secondary md:text-3xl">{m.hub_h1()}</p>
				<p class="max-w-2xl text-lg leading-relaxed text-marketing-secondary">
					{m.hub_hero_body()}
				</p>
			</div>
			<div class="relative hidden h-full w-[26rem] lg:block" aria-hidden="true">
				<img src={glyphField} alt="" class="absolute top-0 right-0 w-full" />
				<img src={glyphTrail} alt="" class="absolute bottom-6 left-0 w-44" />
			</div>
		</div>
		<!-- Every kind of business along one street, each with its computers -->
		<PixelStreet class="-mx-4 mt-16 h-36 w-[calc(100%+2rem)] md:mt-20 md:h-52" />
	</PixelTrail>
</section>
