<script lang="ts" module>
	import type { IconComponent } from '$lib/components/elements/icon-tile.svelte';

	export type Feature = {
		icon?: IconComponent;
		title: string;
		body: string;
		badge?: string;
		href?: string;
		cta?: string;
	};

	export type FeatureCardSize = 'sm' | 'md' | 'lg';
</script>

<script lang="ts">
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import { cn } from '$lib/utils';
	import Card from './card.svelte';
	import IconTile from '$lib/components/elements/icon-tile.svelte';
	import { Badge } from '$lib/components/ui/badge';

	let {
		icon,
		title,
		body,
		badge,
		href,
		cta,
		size = 'md',
		reveal = false,
		class: className
	}: Feature & { size?: FeatureCardSize; reveal?: number | false; class?: string } = $props();

	const paddings: Record<FeatureCardSize, string> = {
		sm: 'p-6',
		md: 'p-7',
		lg: 'p-7 md:p-9'
	};
</script>

<Card {href} {reveal} class={cn('flex h-full flex-col gap-6', paddings[size], className)}>
	<div class={cn('flex flex-1 flex-col', size === 'sm' ? 'gap-4' : 'gap-5')}>
		{#if icon}
			<IconTile {icon} size={size === 'sm' ? 'sm' : 'md'} />
		{/if}
		<div class="flex flex-col gap-2">
			<div class="flex items-center gap-2">
				<h3 class="font-semibold">{title}</h3>
				{#if badge}
					<Badge variant="secondary" class="text-[10px] font-semibold tracking-wide uppercase"
						>{badge}</Badge
					>
				{/if}
			</div>
			<p class="text-sm leading-relaxed text-muted-foreground">{body}</p>
		</div>
	</div>
	{#if href}
		<div class="flex items-center gap-1 text-sm font-medium text-primary">
			{cta}
			<ArrowRightIcon size={14} class="transition-transform group-hover:translate-x-1" />
		</div>
	{/if}
</Card>
