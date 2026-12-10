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
		class: className,
		children,
		...restProps
	}: ComponentProps<typeof CursorArea> & {
		startMenuOpen?: boolean;
		wallpaper?: string;
		darkWallpaper?: string;
	} = $props();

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
	<Tooltip.Provider>
		{@render children?.()}
	</Tooltip.Provider>
</CursorArea>
