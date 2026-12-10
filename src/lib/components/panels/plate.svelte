<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';
	import { PixelTrail } from '$lib/components/ui/pixel-trail';
	import clouds from '$lib/assets/clouds.png';

	let {
		tone = 'blue',
		label,
		tag,
		drift = true,
		class: className,
		children
	}: {
		/** blue: the hard marketing panel, sky: a soft gradient into the page */
		tone?: 'blue' | 'sky';
		/** Small label in the top left corner */
		label?: string;
		/** Mono label in the top right corner */
		tag?: string;
		/** Pixel clouds drifting along the bottom edge, in front of the content */
		drift?: boolean;
		class?: string;
		children?: Snippet;
	} = $props();

	const frame =
		'relative isolate overflow-hidden rounded-marketing aspect-[4/3] sm:aspect-video lg:aspect-[21/9]';
</script>

{#snippet inner()}
	{#if label || tag}
		<div
			class={cn(
				'pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-4 px-5 pt-4 text-sm sm:px-6 sm:pt-5',
				tone === 'sky' && 'text-marketing-primary dark:text-link'
			)}
		>
			<span>{label}</span>
			{#if tag}
				<span class="truncate font-mono max-sm:hidden">{tag}</span>
			{/if}
		</div>
	{/if}
	{@render children?.()}
	{#if drift}
		<div
			class="pointer-events-none absolute bottom-0 left-0 z-20 flex w-max animate-clouds [image-rendering:pixelated] *:h-12 *:w-auto *:max-w-none motion-reduce:animate-none sm:*:h-16"
		>
			<img src={clouds} alt="" />
			<img src={clouds} alt="" />
		</div>
	{/if}
{/snippet}

{#if tone === 'blue'}
	<PixelTrail
		pixelClass="bg-marketing-secondary"
		class={cn(frame, 'bg-marketing-primary text-marketing-secondary', className)}
	>
		{@render inner()}
	</PixelTrail>
{:else}
	<div
		class={cn(
			frame,
			'border border-border bg-linear-to-b from-card to-marketing-primary/15',
			className
		)}
	>
		{@render inner()}
	</div>
{/if}
