<script lang="ts">
	import { cn } from '$lib/utils';

	let {
		comment,
		command,
		result,
		class: className
	}: { comment?: string; command: string; result?: string; class?: string } = $props();
</script>

<div class={cn('flex flex-col gap-3 rounded-xl bg-muted/50 p-4 font-mono text-sm', className)}>
	<div class="flex flex-col gap-1">
		{#if comment}
			<p class="text-muted-foreground">{comment}</p>
		{/if}
		<p class="line-through opacity-50">{command}</p>
	</div>
	{#if result}
		<p class="text-primary">&#10003; {result}</p>
	{/if}
</div>
