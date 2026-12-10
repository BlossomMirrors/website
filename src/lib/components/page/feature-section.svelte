<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';
	import Heading, { type HeadingText } from '$lib/components/typography/heading.svelte';
	import Lead from '$lib/components/typography/lead.svelte';

	let {
		title,
		body,
		align = 'split',
		class: className,
		extra,
		actions,
		children
	}: {
		title: HeadingText;
		body?: string;
		/**
		 * split: heading left, copy right, plate below; stack: copy under the heading, plate below;
		 * left/right: copy on that side, plate next to it
		 */
		align?: 'split' | 'stack' | 'left' | 'right';
		class?: string;
		/** Sits between the body and the actions, for badges or counters */
		extra?: Snippet;
		actions?: Snippet;
		/** The full-width plate below the header row */
		children?: Snippet;
	} = $props();
</script>

<!-- Editorial header over a full-width plate -->
<section class={cn('flex flex-col gap-10 md:gap-14', className)}>
	{#if align === 'stack'}
		<!-- For short headings that would look lost next to the copy -->
		<div class="flex max-w-2xl flex-col items-start gap-6">
			<Heading text={title} />
			{@render copy()}
		</div>
	{:else if align === 'split'}
		<div class="grid gap-6 md:grid-cols-12 md:items-end md:gap-10">
			<Heading text={title} class="md:col-span-7" />
			<div class="flex flex-col items-start gap-6 md:col-span-5">
				{@render copy()}
			</div>
		</div>
	{:else}
		<!-- Copy and plate side by side; the copy sits on the side named by align -->
		<div class="grid items-center gap-10 md:grid-cols-12 md:gap-12">
			<div
				class={cn(
					'flex flex-col items-start gap-6 md:col-span-5',
					align === 'right' && 'md:order-2'
				)}
			>
				<Heading text={title} />
				{@render copy()}
			</div>
			<div class="md:col-span-7">
				{@render children?.()}
			</div>
		</div>
	{/if}
	{#if align === 'split' || align === 'stack'}
		{@render children?.()}
	{/if}
</section>

{#snippet copy()}
	{#if body}
		<Lead>{body}</Lead>
	{/if}
	{@render extra?.()}
	{#if actions}
		<div class="flex flex-wrap items-center gap-3">
			{@render actions()}
		</div>
	{/if}
{/snippet}
