<script lang="ts">
	import { PixelTrail } from '$lib/components/ui/pixel-trail';
	import * as Desktop from '$lib/components/desktop';
	import { featuredApps, storeApps } from '$lib/components/desktop/arc-store-apps';
	import arc from '$lib/assets/apps/arc.svg';
	import ArcBlock from '$lib/components/marketing/arc-block.svelte';
	import * as m from '$lib/paraglide/messages';

	// Apps drifting towards the store, as the blocks of the Arc logo. x and y are percent
	// of the banner; on load every block flies out from behind the heading to its place.
	const blocks = [
		{ x: 7, y: 14, look: 'size-20 rotate-12', float: '0s' },
		{ x: 16, y: 30, look: 'size-10 -rotate-12', float: '-1.5s' },
		{ x: 4, y: 46, look: 'size-14 rotate-45', float: '-3s' },
		{ x: 86, y: 12, look: 'size-16 -rotate-6', float: '-2s' },
		{ x: 79, y: 34, look: 'size-9 rotate-45', float: '-0.5s' },
		{ x: 88, y: 44, look: 'size-24 rotate-12', float: '-2.5s' }
	];
</script>

<!-- Blue statement banner like the InnoRocket title slides; the store rises out of its bottom edge -->
<section class="@container/arc-hero relative mx-[calc(50%-50vw)] -mt-16 md:-mt-24">
	<PixelTrail
		pixelClass="bg-marketing-secondary"
		class="flex flex-col items-center bg-marketing-primary px-4 pt-14 text-marketing-secondary md:pt-20"
	>
		<div class="[container-type:size] pointer-events-none absolute inset-0 hidden lg:block">
			{#each blocks as block, i (block.look)}
				<div
					class="absolute animate-float motion-reduce:animate-none"
					style="left: {block.x}%; top: {block.y}%; animation-delay: {block.float}"
				>
					<div
						class="fly-out"
						style="--dx: {50 - block.x}cqw; --dy: {24 - block.y}cqh; animation-delay: {150 +
							i * 70}ms"
					>
						<ArcBlock highlight={45} shade={20} class="ring-1 ring-white/30 {block.look}" />
					</div>
				</div>
			{/each}
		</div>

		<div
			class="flex w-full max-w-7xl flex-col items-center gap-8 pt-12 text-center md:px-4 md:pt-16"
		>
			<h1
				class="font-display text-[19cqw] leading-[0.85] font-semibold text-marketing-secondary uppercase not-italic md:text-[13cqw] xl:text-[11rem]"
			>
				<span class="block">{m.arcp_hero_title1()}</span>
				<span class="block">{m.arcp_hero_title2()}</span>
			</h1>
			<p class="max-w-2xl text-lg leading-relaxed text-balance">{m.arcp_hero_body()}</p>
		</div>

		<!-- Cut off by the banner edge, like a window just opened from the taskbar -->
		<div class="mt-14 h-[min(34rem,60vw)] w-full max-w-5xl overflow-hidden md:mt-20">
			<div class="h-[calc(100%+6rem)] drop-shadow-2xl">
				<Desktop.ArcWindow
					icon={arc}
					heading={m.downloads_desktop_arc_heading()}
					description={m.downloads_desktop_arc_description()}
					featured={featuredApps}
					apps={storeApps}
					class="h-full rounded-b-none"
				/>
			</div>
		</div>
	</PixelTrail>
</section>

<style>
	.fly-out {
		animation: fly-out 1.1s cubic-bezier(0.16, 1, 0.3, 1) both;
	}

	@keyframes fly-out {
		from {
			opacity: 0;
			transform: translate(var(--dx), var(--dy)) scale(0.3) rotate(-120deg);
		}
		30% {
			opacity: 1;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.fly-out {
			animation: none;
		}
	}
</style>
