<script lang="ts">
	import { reveal as revealAction } from '$lib/actions/reveal';
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';
	import Heading, { type HeadingSize, type HeadingText } from './heading.svelte';
	import Lead from './lead.svelte';
	import Note from './note.svelte';
	import IconTile, { type IconComponent } from '$lib/components/elements/icon-tile.svelte';

	let {
		title,
		body,
		footnote,
		icon,
		size = 'lg',
		level = 2,
		align = 'left',
		reveal = 0,
		class: className,
		heading,
		actions,
		children
	}: {
		title?: HeadingText;
		body?: string | string[];
		footnote?: string;
		icon?: IconComponent;
		size?: HeadingSize;
		level?: 1 | 2;
		align?: 'left' | 'center';
		reveal?: number | false;
		class?: string;
		heading?: Snippet;
		actions?: Snippet;
		children?: Snippet;
	} = $props();

	const paragraphs = $derived(body === undefined ? [] : Array.isArray(body) ? body : [body]);
	const center = $derived(align === 'center');
	const bodyGap = $derived(
		size === 'xl' || size === 'lg' || size === 'display' ? 'gap-6' : 'gap-4'
	);
</script>

<div
	class={cn('flex flex-col gap-8', center && 'text-center', className)}
	use:revealAction={reveal}
>
	<div class={cn('flex flex-col', bodyGap)}>
		<div class={cn('flex flex-col', level === 1 ? 'gap-6' : 'gap-4')}>
			{#if icon}
				<IconTile {icon} size={level === 1 ? 'xl' : 'lg'} class={cn(center && 'mx-auto')} />
			{/if}
			<Heading {level} {size} text={title} children={heading} />
		</div>
		{#if paragraphs.length}
			<div class="flex flex-col gap-4">
				{#each paragraphs as paragraph, i (i)}
					<Lead class={cn(center && 'mx-auto max-w-xl')}>{paragraph}</Lead>
				{/each}
			</div>
		{/if}
	</div>
	{@render children?.()}
	{#if actions}
		<div class={cn('flex flex-wrap gap-3', center && 'justify-center')}>
			{@render actions()}
		</div>
	{/if}
	{#if footnote}
		<Note size="xs">{footnote}</Note>
	{/if}
</div>
