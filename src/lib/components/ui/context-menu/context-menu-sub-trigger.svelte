<script lang="ts">
	import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';
	import IconChevronRight from '@tabler/icons-svelte/icons/chevron-right';
	import { cn, type WithoutChild } from '$lib/utils';

	let {
		ref = $bindable(null),
		class: className,
		inset,
		children,
		...restProps
	}: WithoutChild<ContextMenuPrimitive.SubTriggerProps> & {
		inset?: boolean;
	} = $props();
</script>

<ContextMenuPrimitive.SubTrigger
	bind:ref
	data-slot="context-menu-sub-trigger"
	data-inset={inset}
	class={cn(
		'flex cursor-pointer items-center rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-inset:pl-8 data-open:bg-accent data-open:text-accent-foreground **:[svg]:pointer-events-none **:[svg]:size-4 **:[svg]:shrink-0',
		className
	)}
	{...restProps}
>
	{@render children?.()}
	<IconChevronRight class="cn-rtl-flip ml-auto" />
</ContextMenuPrimitive.SubTrigger>
