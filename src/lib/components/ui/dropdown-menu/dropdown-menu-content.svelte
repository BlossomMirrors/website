<script lang="ts">
	import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';
	import { cn, type WithoutChildrenOrChild } from '$lib/utils';
	import DropdownMenuPortal from './dropdown-menu-portal.svelte';
	import type { ComponentProps } from 'svelte';

	let {
		ref = $bindable(null),
		sideOffset = 4,
		align = 'start',
		portalProps,
		class: className,
		...restProps
	}: DropdownMenuPrimitive.ContentProps & {
		portalProps?: WithoutChildrenOrChild<ComponentProps<typeof DropdownMenuPortal>>;
	} = $props();
</script>

<DropdownMenuPortal {...portalProps}>
	<DropdownMenuPrimitive.Content
		bind:ref
		data-slot="dropdown-menu-content"
		{sideOffset}
		{align}
		class={cn(
			'relative z-50 max-h-(--bits-dropdown-menu-content-available-height) w-(--bits-dropdown-menu-anchor-width) min-w-32 origin-(--bits-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md bg-popover/60 p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 backdrop-blur-md backdrop-opacity-100 backdrop-saturate-150 transition duration-150 ease-out *:transition-opacity *:duration-150 *:ease-out **:data-[slot$=-separator]:bg-foreground/5 motion-reduce:transition-none motion-reduce:*:transition-none data-closed:overflow-hidden data-transitioning:bg-transparent data-transitioning:shadow-none data-transitioning:ring-0 data-transitioning:backdrop-opacity-0 data-transitioning:*:opacity-0',
			className
		)}
		{...restProps}
	/>
</DropdownMenuPortal>
