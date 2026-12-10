<script lang="ts">
	import type { HTMLAttributes } from "svelte/elements";
	import monitor from "$lib/assets/crt/monitor.webp";
	import scanlines from "$lib/assets/crt/scanlines.webp";
	import { PixelTrail } from "$lib/components/ui/pixel-trail";
	import { Wallpaper } from "$lib/components/ui/wallpaper";
	import { cn, type WithElementRef } from "$lib/utils";

	let {
		ref = $bindable(null),
		wallpaper,
		darkWallpaper,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		wallpaper?: string;
		darkWallpaper?: string;
	} = $props();

	// Projects the 4:3 screen onto the glass opening of monitor.webp, measured from the photo
	const screen =
		"translate(21.8cqh, 11.12cqh) perspective(256.9cqh) matrix3d(0.7739, 0.1598, 0.7804, 0, -0.2826, 1.2385, -0.2255, 0, 0, 0, 1, 0, 0, 0, 0, 1)";

	const glyphs = Array.from({ length: 24 * 10 }, (_, i) => {
		const x = i % 24;
		const y = Math.floor(i / 24);
		// Fixed jitter so the fade from the bottom left corner does not look like a plain gradient
		const jitter = (((x * 7 + y * 13) % 5) - 2) * 0.07;
		const value = 1 - Math.hypot(x / 23, 1 - y / 9) / 1.25 + jitter;
		return { x, y, level: Math.round(Math.min(1, Math.max(0, value)) * 6) };
	}).filter((glyph) => glyph.level > 0);
</script>

<div
	bind:this={ref}
	data-slot="monitor-hero"
	class={cn("@container/monitor-hero relative isolate w-full overflow-hidden", className)}
	{...restProps}
>
	<PixelTrail
		data-slot="monitor-hero-panel"
		pixelClass="bg-marketing-secondary"
		class="z-10 flex flex-col justify-between gap-[6cqw] bg-marketing-primary p-[6cqw] font-display text-[8cqw] leading-none font-semibold text-marketing-secondary uppercase @3xl/monitor-hero:me-[min(24cqw,22rem)] @3xl/monitor-hero:min-h-[min(24cqw,22rem)] @3xl/monitor-hero:gap-[2cqw] @3xl/monitor-hero:p-[min(2.5cqw,2.25rem)] @3xl/monitor-hero:pe-[min(9cqw,8.25rem)] @3xl/monitor-hero:text-[min(3.6cqw,3.25rem)] @3xl/monitor-hero:[clip-path:polygon(0_0,100%_0,calc(100%-min(6.5cqw,6rem))_100%,0_100%)]"
	>
		<div class="flex flex-col">
			{@render children?.()}
		</div>
		<svg
			viewBox="0 0 240 100"
			fill="currentColor"
			class="w-[50cqw] @3xl/monitor-hero:w-[min(12cqw,11rem)]"
			aria-hidden="true"
		>
			{#each glyphs as { x, y, level } (`${x}-${y}`)}
				<g transform="translate({x * 10} {y * 10})">
					{#if level === 1}
						<rect x="4.4" y="4.4" width="1.2" height="1.2" opacity="0.7" />
					{:else if level === 2}
						<rect x="3.8" y="3.8" width="2.4" height="2.4" />
					{:else if level === 3}
						<path
							d="M0 1.67H10M0 5H10M0 8.33H10M1.67 0V10M5 0V10M8.33 0V10"
							stroke="currentColor"
							stroke-width="0.45"
							opacity="0.75"
						/>
					{:else if level === 4}
						<path d="M0 0L10 10M10 0L0 10" stroke="currentColor" stroke-width="0.9" opacity="0.8" />
					{:else if level === 5}
						<rect
							x="1.1"
							y="1.1"
							width="7.8"
							height="7.8"
							fill="none"
							stroke="currentColor"
							stroke-width="1.8"
						/>
					{:else}
						<rect width="10" height="10" />
					{/if}
				</g>
			{/each}
		</svg>
	</PixelTrail>
	<div
		class="@container-size pointer-events-none relative mt-4 aspect-[5/3] @3xl/monitor-hero:absolute @3xl/monitor-hero:inset-0 @3xl/monitor-hero:mt-0 @3xl/monitor-hero:aspect-auto"
		aria-hidden="true"
	>
		<div class="absolute top-[5cqh] -right-[69cqh] w-[134cqh] origin-top-left scale-80 rotate-15 @3xl/monitor-hero:-top-[2cqh] @3xl/monitor-hero:-right-[40cqh] @3xl/monitor-hero:scale-110">
			<div
				class="absolute top-0 left-0 h-[57.75cqh] w-[77cqh] origin-top-left"
				style:transform={screen}
			>
				<Wallpaper
					src={wallpaper}
					darkSrc={darkWallpaper}
					class="absolute -inset-x-[30%] -inset-y-[40%] opacity-80 blur-[11cqh]"
				/>
			</div>
			<div
				class="absolute top-0 left-0 h-[57.75cqh] w-[77cqh] origin-top-left overflow-hidden"
				style:transform={screen}
			>
				<Wallpaper src={wallpaper} darkSrc={darkWallpaper} class="size-full" />
				<div
					class="absolute inset-x-0 top-0 animate-scanlines opacity-30 motion-reduce:animate-none"
				>
					<img src={scanlines} alt="" class="w-full" />
					<img src={scanlines} alt="" class="w-full" />
				</div>
			</div>
			<img src={monitor} alt="" class="relative w-full" />
			<div
				class="absolute top-0 left-0 h-[57.75cqh] w-[77cqh] origin-top-left mix-blend-plus-lighter"
				style:transform={screen}
			>
				<Wallpaper
					src={wallpaper}
					darkSrc={darkWallpaper}
					class="size-full opacity-60 blur-[3cqh]"
				/>
			</div>
		</div>
	</div>
</div>
