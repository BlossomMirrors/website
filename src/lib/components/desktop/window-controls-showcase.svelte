<script lang="ts">
	import * as m from '$lib/paraglide/messages';

	import wallpaperDark from '$lib/assets/wallpaper-dark.png?enhanced&imgWidth=1280';
	import wallpaperLight from '$lib/assets/wallpaper-light.png?enhanced&imgWidth=1280';
	import logo from '$lib/assets/blossom/logo.svg';
	import WindowControl from './window-control.svelte';
	import ThemedImage from '$lib/components/media/themed-image.svelte';
	import { CursorArea } from '$lib/components/ui/cursor-area';
	import { Window } from '$lib/components/ui/window';

	const buttons = ['minimize', 'maximize', 'close'] as const;
	let hovered = $state<(typeof buttons)[number]>();
</script>

<CursorArea class="flex flex-col gap-4">
	<Window title="BlossomOS" class="aspect-auto bg-card select-none" contentClass="p-0" bind:hovered>
		{#snippet icon()}
			<img src={logo} alt="" />
		{/snippet}
		<div class="h-32 overflow-hidden">
			<ThemedImage
				dark={wallpaperDark}
				light={wallpaperLight}
				alt={m.alt_blossomos_desktop()}
				sizes="(min-width: 768px) 50vw, 100vw"
				class="size-full object-cover object-top"
			/>
		</div>
	</Window>

	<div
		class="flex items-center justify-center gap-10 rounded-2xl border border-border bg-card/50 py-10"
	>
		{#each buttons as btn (btn)}
			<WindowControl
				type={btn}
				bind:hovered
				class="size-16 transition-transform duration-150 *:scale-[calc(64/18)] data-hovered:scale-110"
			/>
		{/each}
	</div>
	<p class="text-center text-xs text-muted-foreground">{m.design_hint()}</p>
</CursorArea>
