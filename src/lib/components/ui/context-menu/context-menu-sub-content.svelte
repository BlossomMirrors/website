<script lang="ts">
	import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';
	import { cn, type WithoutChildrenOrChild } from '$lib/utils';
	import ContextMenuPortal from './context-menu-portal.svelte';
	import type { ComponentProps } from 'svelte';

	let {
		ref = $bindable(null),
		class: className,
		align = 'start',
		alignOffset = -3,
		portalProps,
		...restProps
	}: ContextMenuPrimitive.SubContentProps & {
		portalProps?: WithoutChildrenOrChild<ComponentProps<typeof ContextMenuPortal>>;
	} = $props();
</script>

<ContextMenuPortal {...portalProps}>
	<ContextMenuPrimitive.SubContent
		bind:ref
		data-slot="context-menu-sub-content"
		{align}
		{alignOffset}
		class={cn(
			'relative z-50 min-w-32 origin-(--bits-context-menu-content-transform-origin) overflow-hidden rounded-md border bg-popover/60 p-1 text-popover-foreground shadow-lg backdrop-blur-md backdrop-opacity-100 backdrop-saturate-150 transition duration-150 ease-out *:transition-opacity *:duration-150 *:ease-out **:data-[slot$=-separator]:bg-foreground/5 motion-reduce:transition-none motion-reduce:*:transition-none data-transitioning:bg-transparent data-transitioning:shadow-none data-transitioning:ring-0 data-transitioning:backdrop-opacity-0 data-transitioning:*:opacity-0',
			className
		)}
		{...restProps}
	/>
</ContextMenuPortal>
