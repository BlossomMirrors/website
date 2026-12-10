<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';

	let {
		class: className,
		children
	}: { class?: string; children: Snippet } = $props();
</script>

<div
	class={cn(
		'flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium',
		className
	)}
>
	{@render children()}
</div>
