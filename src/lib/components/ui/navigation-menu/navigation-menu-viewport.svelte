<script lang="ts">
	import { NavigationMenu as NavigationMenuPrimitive } from 'bits-ui';
	import { cn } from '$lib/utils';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: NavigationMenuPrimitive.ViewportProps = $props();
</script>

<div class={cn('absolute start-0 top-full isolate z-50 flex justify-center')}>
	<NavigationMenuPrimitive.Viewport
		bind:ref
		data-slot="navigation-menu-viewport"
		class={cn(
			'origin-top-center relative mt-1.5 w-full overflow-hidden rounded-md bg-popover/60 text-popover-foreground shadow-md ring-1 ring-foreground/10 backdrop-blur-md backdrop-opacity-100 backdrop-saturate-150 transition duration-150 ease-out starting:bg-transparent starting:shadow-none starting:ring-0 starting:backdrop-opacity-0',
			'h-[calc(var(--bits-navigation-menu-viewport-height)_+_1rem)] md:w-[calc(var(--bits-navigation-menu-viewport-width)_+_1rem)]',
			className
		)}
		{...restProps}
	/>
</div>
