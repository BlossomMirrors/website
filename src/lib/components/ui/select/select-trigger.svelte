<script lang="ts">
	import { Select as SelectPrimitive } from 'bits-ui';
	import IconChevronDown from '@tabler/icons-svelte/icons/chevron-down';
	import { cn, type WithoutChild } from '$lib/utils';
	import { getSelectPlacement } from './select-placement.svelte.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		size = 'default',
		...restProps
	}: WithoutChild<SelectPrimitive.TriggerProps> & {
		size?: 'sm' | 'default';
	} = $props();

	const placement = getSelectPlacement();

	$effect(() => {
		const trigger = ref;
		if (!trigger || !placement) return;
		const predict = () => placement.predict(trigger);
		predict();
		window.addEventListener('resize', predict);
		window.addEventListener('scroll', predict, { capture: true, passive: true });
		return () => {
			window.removeEventListener('resize', predict);
			window.removeEventListener('scroll', predict, { capture: true });
		};
	});
</script>

<SelectPrimitive.Trigger
	bind:ref
	data-slot="select-trigger"
	data-size={size}
	class={cn(
		'group/select-trigger flex w-fit items-center justify-between gap-1.5 rounded-md border border-input bg-button py-2 pr-2 pl-2.5 text-sm whitespace-nowrap shadow-xs transition duration-250 ease-out-quint outline-none hover:bg-button-hover focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 **:[svg]:pointer-events-none **:[svg]:size-4 **:[svg]:shrink-0',
		className
	)}
	{...restProps}
>
	{@render children?.()}
	<IconChevronDown
		stroke={1.25}
		class={cn(
			'text-muted-foreground transition-transform duration-200',
			placement?.side === 'top'
				? 'rotate-180 group-data-open/select-trigger:rotate-0'
				: 'group-data-open/select-trigger:rotate-180'
		)}
	/>
</SelectPrimitive.Trigger>
