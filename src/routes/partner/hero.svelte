<script lang="ts">
	import { PixelTrail } from '$lib/components/ui/pixel-trail';
	import Network from './network.svelte';
	import glyphTrail from '$lib/assets/marketing/glyph-trail.png';
	import * as m from '$lib/paraglide/messages';
</script>

<!-- Blue statement banner like on /arc and /hub; here with the partner network beside it -->
<section class="@container/partner-hero relative mx-[calc(50%-50vw)] -mt-16 md:-mt-24">
	<PixelTrail
		pixelClass="bg-marketing-secondary"
		class="flex flex-col items-center overflow-hidden bg-marketing-primary px-4 pt-20 pb-24 text-marketing-secondary md:pt-28 md:pb-32"
	>
		<img
			src={glyphTrail}
			alt=""
			class="pointer-events-none absolute right-[4%] bottom-6 w-[10cqw] max-w-48 max-md:hidden"
		/>
		<div
			class="relative grid w-full max-w-7xl items-center gap-12 md:px-4 lg:grid-cols-[1fr_minmax(0,32rem)]"
		>
			<div class="flex flex-col items-start gap-8">
				<h1
					class="font-display text-[17cqw] leading-[0.85] font-semibold text-marketing-secondary uppercase not-italic md:text-[12cqw] lg:text-[8cqw] xl:text-[7.5rem]"
				>
					<span class="block">{m.partner_hero_title1()}</span>
					<span class="block ps-[0.6em]">{m.partner_hero_title2()}</span>
				</h1>
				<p class="text-2xl font-semibold text-marketing-secondary md:text-3xl">
					{m.partner_hero_tagline()}
				</p>
				<p class="max-w-2xl text-lg leading-relaxed text-marketing-secondary">
					{m.partner_hero_body()}
				</p>
			</div>
			<!-- One Blossom, many partners, even more customers -->
			<div class="hidden lg:block"><Network /></div>
		</div>
	</PixelTrail>
</section>
