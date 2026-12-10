<script lang="ts">
	import * as m from '$lib/paraglide/messages';

	import wallpaperDark from '$lib/assets/wallpaper-dark.png?enhanced&imgWidth=1280';
	import wallpaperLight from '$lib/assets/wallpaper-light.png?enhanced&imgWidth=1280';
	import logo from '$lib/assets/blossom/logo.svg';
	import WindowControl from './window-control.svelte';
	import ThemedImage from '$lib/components/media/themed-image.svelte';
	import { CursorArea } from '$lib/components/ui/cursor-area';
	import { Window } from '$lib/components/ui/window';
	import { cn } from '$lib/utils';

	let { class: className }: { class?: string } = $props();

	const buttons = ['minimize', 'maximize', 'close'] as const;
	let hovered = $state<(typeof buttons)[number]>();
</script>

<!-- Hovering the large controls lights up the matching control in the title bar -->
<CursorArea class={cn('h-full', className)}>
	<Window
		title="BlossomOS"
		class="aspect-auto h-full bg-card select-none"
		contentClass="relative flex-1 p-0"
		bind:hovered
	>
		{#snippet icon()}
			<img src={logo} alt="" />
		{/snippet}
		<ThemedImage
			dark={wallpaperDark}
			light={wallpaperLight}
			alt={m.alt_blossomos_desktop()}
			sizes="(min-width: 768px) 50vw, 100vw"
			class="absolute inset-0 size-full object-cover object-top"
		/>
		<div class="absolute inset-0 flex items-center justify-center">
			<div
				class="flex items-center gap-6 rounded-2xl border border-white/40 bg-white/55 px-8 py-5 backdrop-blur-md dark:border-white/10 dark:bg-black/35"
			>
				{#each buttons as btn (btn)}
					<WindowControl
						type={btn}
						bind:hovered
						class="size-12 transition-transform duration-150 *:scale-[calc(48/18)] data-hovered:scale-110"
					/>
				{/each}
			</div>
		</div>
	</Window>
</CursorArea>
