<script lang="ts">
	import type { ComponentProps } from "svelte";
	import { CursorArea } from "$lib/components/ui/cursor-area";
	import * as Tooltip from "$lib/components/ui/tooltip";
	import { Wallpaper } from "$lib/components/ui/wallpaper";
	import { cn } from "$lib/utils";
	import { setDesktop } from "./context.svelte.js";

	let {
		ref = $bindable(null),
		startMenuOpen = $bindable(false),
		wallpaper,
		darkWallpaper,
		glare = true,
		class: className,
		children,
		...restProps
	}: ComponentProps<typeof CursorArea> & {
		startMenuOpen?: boolean;
		wallpaper?: string;
		darkWallpaper?: string;
		/** A strip of light sweeps over the screen once, like a monitor switching on */
		glare?: boolean;
	} = $props();

	// The glare only sweeps once the desktop has scrolled into view
	let sweeping = $state(false);

	$effect(() => {
		if (!glare || !ref) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					sweeping = true;
					observer.disconnect();
				}
			},
			{ threshold: 0.4 }
		);
		observer.observe(ref);
		return () => observer.disconnect();
	});

	setDesktop({
		get startMenuOpen() {
			return startMenuOpen;
		},
		set startMenuOpen(open) {
			startMenuOpen = open;
		},
	});
</script>

<CursorArea
	bind:ref
	data-slot="desktop"
	class={cn(
		"@container/desktop relative isolate aspect-video w-full overflow-hidden bg-surface-low text-foreground select-none",
		className
	)}
	{...restProps}
>
	<Wallpaper src={wallpaper} darkSrc={darkWallpaper} class="absolute inset-0 -z-10" />
	{#if glare}
		<!-- Over the wallpaper, under the windows -->
		<div
			class={['desktop-glare pointer-events-none absolute inset-0 -z-5', sweeping && 'sweep']}
			aria-hidden="true"
		></div>
	{/if}
	<Tooltip.Provider>
		{@render children?.()}
	</Tooltip.Provider>
</CursorArea>

<style>
	.desktop-glare {
		transform: translateY(-100%);
		background: linear-gradient(
			180deg,
			transparent 0%,
			transparent 20%,
			rgb(255 255 255 / 0.06) 35%,
			rgb(255 255 255 / 0.22) 48%,
			rgb(255 255 255 / 0.28) 50%,
			rgb(255 255 255 / 0.22) 52%,
			rgb(255 255 255 / 0.06) 65%,
			transparent 80%,
			transparent 100%
		);
	}

	.desktop-glare.sweep {
		animation: desktop-glare 2.6s 0.3s cubic-bezier(0.45, 0, 0.25, 1) forwards;
	}

	@keyframes desktop-glare {
		to {
			transform: translateY(100%);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.desktop-glare {
			display: none;
		}
	}
</style>
