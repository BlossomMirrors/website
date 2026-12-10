<script lang="ts" module>
	export type ArcBlockProps = {
		/** How far the block is lifted towards white, in percent */
		highlight?: number;
		/** How far the block is sunk towards black, in percent */
		shade?: number;
		class?: string;
		style?: string;
		children?: import('svelte').Snippet;
	};
</script>

<script lang="ts">
	import { cn } from '$lib/utils';

	// One app, as the blue rounded block from the Arc logo and the Forge loader
	let { highlight = 30, shade = 45, class: className, style, children }: ArcBlockProps = $props();
</script>

<span
	class={cn(
		'relative flex size-12 items-center justify-center overflow-hidden rounded-[30%] text-white shadow-[0_0.4em_1.2em_color-mix(in_srgb,var(--color-marketing-primary)_30%,transparent)]',
		className
	)}
	style="background: linear-gradient(135deg, color-mix(in srgb, white {highlight}%, var(--color-marketing-primary)), color-mix(in srgb, black {shade}%, var(--color-marketing-primary))); {style ??
		''}"
	aria-hidden={children ? undefined : 'true'}
>
	<span class="absolute inset-0 bg-linear-135 from-white/25 to-transparent to-60%"></span>
	{#if children}
		<span class="relative">{@render children()}</span>
	{/if}
</span>
