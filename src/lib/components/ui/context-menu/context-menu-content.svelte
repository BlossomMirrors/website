<script lang="ts">
	import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';
	import { cn } from '$lib/utils';
	import type { WithoutChildrenOrChild } from '$lib/utils';
	import ContextMenuPortal from './context-menu-portal.svelte';
	import type { ComponentProps } from 'svelte';

	let {
		ref = $bindable(null),
		portalProps,
		class: className,
		...restProps
	}: ContextMenuPrimitive.ContentProps & {
		portalProps?: WithoutChildrenOrChild<ComponentProps<typeof ContextMenuPortal>>;
	} = $props();
</script>

<ContextMenuPortal {...portalProps}>
	<ContextMenuPrimitive.Content
		bind:ref
		data-slot="context-menu-content"
		class={cn(
			'relative z-50 max-h-(--bits-context-menu-content-available-height) min-w-36 origin-(--bits-context-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md bg-popover/60 p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 backdrop-blur-md backdrop-opacity-100 backdrop-saturate-150 transition duration-150 ease-out *:transition-opacity *:duration-150 *:ease-out **:data-[slot$=-separator]:bg-foreground/5 motion-reduce:transition-none motion-reduce:*:transition-none data-transitioning:bg-transparent data-transitioning:shadow-none data-transitioning:ring-0 data-transitioning:backdrop-opacity-0 data-transitioning:*:opacity-0',
			className
		)}
		{...restProps}
	/>
</ContextMenuPortal>
