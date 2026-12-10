<script lang="ts">
	import { cn } from '$lib/utils';
	import IconTile, { type IconComponent } from '$lib/components/elements/icon-tile.svelte';

	let {
		icon,
		title,
		body,
		variant = 'plain',
	}: {
		icon: IconComponent;
		title: string;
		body: string;
		variant?: 'plain' | 'card';
	} = $props();

	const card = $derived(variant === 'card');
</script>

<div
	class={cn('flex gap-4', card && 'items-start rounded-2xl border border-border bg-card p-5')}
>
	<IconTile {icon} size="xs" class="mt-0.5" />
	<div class={cn('flex flex-col', card ? 'gap-0.5' : 'gap-1')}>
		<p class={cn('font-semibold', card && 'text-sm')}>{title}</p>
		<p class={cn('text-sm text-muted-foreground', !card && 'leading-relaxed')}>
			{body}
		</p>
	</div>
</div>
