<script lang="ts">
	import { cn } from '$lib/utils';

	let {
		items,
		cols = 1,
		class: className
	}: {
		items: { title: string; body: string }[];
		cols?: 1 | 3;
		class?: string;
	} = $props();
</script>

<ol class={cn('grid gap-8', cols === 3 && 'md:grid-cols-3 md:gap-10', className)}>
	{#each items as item, i (item.title)}
		<li class="grid grid-cols-[2.5rem_minmax(0,1fr)] content-start gap-x-4 gap-y-2">
			<span class="row-span-2 pt-1.5 font-mono text-sm text-text-tertiary tabular-nums">
				{String(i + 1).padStart(2, '0')}
			</span>
			<h3 class="font-serif text-2xl">{item.title}</h3>
			<p class="leading-relaxed text-muted-foreground">{item.body}</p>
		</li>
	{/each}
</ol>
