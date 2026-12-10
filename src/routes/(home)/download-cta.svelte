<script lang="ts">
	import IconDownload from '@tabler/icons-svelte/icons/download';
	import IconArrowRight from '@tabler/icons-svelte/icons/arrow-right';
	import { resolve } from '$app/paths';
	import { PixelTrail } from '$lib/components/ui/pixel-trail';
	import clouds from '$lib/assets/clouds.png';
	import leftPtr from '$lib/assets/cursors/left_ptr.svg';
	import glyphTrail from '$lib/assets/marketing/glyph-trail.png';
	import paperPlane from '$lib/assets/marketing/paper-plane.png';
	import * as m from '$lib/paraglide/messages';

	const pointers = [
		'-top-8 -left-9 rotate-165',
		'-bottom-9 -left-8 rotate-75',
		'-top-9 -right-8 -rotate-105'
	];
</script>

<section class="py-10 md:py-16">
	<div class="@container/cta relative isolate mx-[calc(50%-50vw)]">
		<PixelTrail
			pixelClass="bg-marketing-secondary"
			class="flex flex-col gap-6 rounded-marketing bg-marketing-primary px-10 pt-24 pb-20 text-marketing-secondary @4xl/cta:ms-[16cqw] @4xl/cta:grid @4xl/cta:grid-cols-[auto_1fr] @4xl/cta:items-center @4xl/cta:gap-x-12 @4xl/cta:ps-[max(12rem,20cqw)] @4xl/cta:pe-[max(1.5rem,calc(50cqw_-_39rem))] @4xl/cta:pt-12 @4xl/cta:pb-16 @4xl/cta:[clip-path:polygon(0_0,100%_0,100%_100%,8rem_100%)]"
		>
			<div
				class="pointer-events-none absolute bottom-0 left-0 flex w-max animate-clouds opacity-70 [image-rendering:pixelated] *:h-14 *:w-auto *:max-w-none motion-reduce:animate-none"
			>
				<img src={clouds} alt="" />
				<img src={clouds} alt="" />
			</div>
			<img
				src={glyphTrail}
				alt=""
				class="pointer-events-none absolute top-8 right-6 w-28 @4xl/cta:top-14 @4xl/cta:right-auto @4xl/cta:left-[max(6rem,10cqw)] @4xl/cta:w-32"
			/>
			<h2
				class="relative font-display text-6xl leading-none font-semibold text-marketing-secondary uppercase not-italic @4xl/cta:row-span-2 @4xl/cta:text-[clamp(4rem,6cqw,6rem)]"
			>
				<span class="block">{m.cta_header1()}</span>
				<span class="block ps-[0.4em]">{m.cta_header2()}</span>
			</h2>
			<p class="relative max-w-xl text-base leading-relaxed text-pretty @4xl/cta:self-end">
				{m.cta_description()}
			</p>
			<div
				class="relative flex flex-wrap items-center gap-x-4 gap-y-4 font-display text-2xl leading-none font-semibold uppercase @4xl/cta:self-start"
			>
				<div class="relative">
					<a
						href={resolve('/downloads')}
						class="flex items-center gap-2 rounded-marketing bg-marketing-white px-5 py-2.5 text-marketing-primary transition-colors hover:bg-marketing-white/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-marketing-secondary"
					>
						<IconDownload class="size-5" stroke={2.5} />
						{m.cta_download()}
					</a>
					{#each pointers as pointer (pointer)}
						<img src={leftPtr} alt="" class="pointer-events-none absolute size-8 {pointer}" />
					{/each}
				</div>
				<a
					href="https://discord.gg/dTqsBdxvNr"
					class="flex items-center gap-2 rounded-marketing px-5 py-2.5 outline-2 -outline-offset-2 outline-marketing-secondary transition-colors hover:bg-marketing-secondary/15 focus-visible:outline-offset-4"
				>
					{m.cta_join_community()}
					<IconArrowRight class="size-5" stroke={2.5} />
				</a>
			</div>
		</PixelTrail>
		<img
			src={paperPlane}
			alt=""
			class="pointer-events-none absolute top-0 left-6 w-60 -translate-y-1/3 -scale-x-100 animate-float motion-reduce:animate-none @4xl/cta:top-1/2 @4xl/cta:left-[max(1.5rem,6cqw)] @4xl/cta:w-[max(16rem,22cqw)] @4xl/cta:-translate-y-1/2"
		/>
	</div>
</section>
