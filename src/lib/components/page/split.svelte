<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';

	let {
		reverse = false,
		class: className,
		children,
		aside
	}: {
		reverse?: boolean;
		class?: string;
		children: Snippet;
		aside: Snippet;
	} = $props();
</script>

<div class={cn('grid items-center gap-12 md:grid-cols-2 md:gap-20', className)}>
	<div class={cn(reverse && 'md:order-2')}>
		{@render children()}
	</div>
	<div class={cn(reverse && 'md:order-1')}>
		{@render aside()}
	</div>
</div>
