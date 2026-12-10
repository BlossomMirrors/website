<script lang="ts">
	import IconCheck from '@tabler/icons-svelte/icons/check';
	import FeatureSection from '$lib/components/page/feature-section.svelte';
	import { PixelTrail } from '$lib/components/ui/pixel-trail';
	import hubBox from '$lib/assets/hub-box.png?enhanced';
	import clouds from '$lib/assets/clouds.png';
	import glyphTrail from '$lib/assets/marketing/glyph-trail.png';
	import glyphField from '$lib/assets/marketing/glyph-field.png';
	import * as m from '$lib/paraglide/messages';

	const cloud = [m.hubp_cloud_p1(), m.hubp_cloud_p2(), m.hubp_cloud_p3()];
	const site = [m.hubp_site_p1(), m.hubp_site_p2(), m.hubp_site_p3()];
</script>

{#snippet points(items: string[])}
	<ul class="flex flex-col gap-2">
		{#each items as item (item)}
			<li class="flex items-start gap-2">
				<IconCheck class="mt-0.5 size-5 shrink-0" stroke={2.5} />
				{item}
			</li>
		{/each}
	</ul>
{/snippet}

<!-- The two ways to run Hub, side by side and equally weighted -->
<section id="cloud-or-site" class="scroll-mt-28">
	<FeatureSection title={m.hubp_where_title()} body={m.hubp_where_body()} align="stack">
		<div class="grid gap-4 md:grid-cols-2">
			<PixelTrail
				pixelClass="bg-marketing-secondary"
				class="@container flex min-h-[30rem] flex-col gap-5 overflow-hidden rounded-marketing bg-marketing-primary p-6 text-marketing-secondary md:p-10"
			>
				<img src={glyphTrail} alt="" class="absolute top-8 right-8 w-[30cqw]" />
				<p class="font-display text-[16cqw] leading-none font-semibold uppercase">
					{m.hubp_cloud_title()}
				</p>
				<p class="max-w-md text-lg">{m.hubp_cloud_body()}</p>
				{@render points(cloud)}
				<div
					class="pointer-events-none absolute bottom-0 left-0 flex w-max animate-clouds [image-rendering:pixelated] *:h-14 *:w-auto *:max-w-none motion-reduce:animate-none"
				>
					<img src={clouds} alt="" />
					<img src={clouds} alt="" />
				</div>
			</PixelTrail>
			<div
				class="@container relative flex min-h-[30rem] flex-col gap-5 overflow-hidden rounded-marketing bg-neutral-950 p-6 text-white md:p-10"
			>
				<img src={glyphField} alt="" class="absolute top-8 right-8 w-[30cqw] opacity-60" />
				<p class="font-display text-[16cqw] leading-none font-semibold uppercase">
					{m.hubp_site_title()}
				</p>
				<p class="relative z-10 max-w-md text-lg text-neutral-300">{m.hubp_site_body()}</p>
				<div class="relative z-10 text-neutral-300">{@render points(site)}</div>
				<enhanced:img
					src={hubBox}
					alt=""
					sizes="(min-width: 768px) 24rem, 60vw"
					class="pointer-events-none absolute -right-[10cqw] -bottom-[20cqw] w-[74cqw] max-w-[640px]"
				/>
			</div>
		</div>
	</FeatureSection>
</section>
