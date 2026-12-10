<script lang="ts">
	import type { Snippet } from 'svelte';
	import Split from './split.svelte';
	import SectionHeader from '$lib/components/typography/section-header.svelte';
	import type { HeadingSize, HeadingText } from '$lib/components/typography/heading.svelte';
	import type { IconComponent } from '$lib/components/elements/icon-tile.svelte';

	let {
		title,
		body,
		icon,
		size = 'lg',
		reverse = false,
		class: className,
		splitClass,
		heading,
		actions,
		children,
		aside
	}: {
		title?: HeadingText;
		body?: string | string[];
		icon?: IconComponent;
		size?: HeadingSize;
		reverse?: boolean;
		class?: string;
		splitClass?: string;
		heading?: Snippet;
		actions?: Snippet;
		children?: Snippet;
		aside: Snippet;
	} = $props();
</script>

<section class={className}>
	<Split {reverse} class={splitClass} {aside}>
		<SectionHeader {title} {body} {icon} {size} {heading} {actions} reveal={false}>
			{@render children?.()}
		</SectionHeader>
	</Split>
</section>
