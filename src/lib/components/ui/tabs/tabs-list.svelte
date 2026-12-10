<script lang="ts" module>
	import { tv, type VariantProps } from 'tailwind-variants';

	export const tabsListVariants = tv({
		base: 'group/tabs-list inline-flex w-fit items-center justify-center rounded-[calc(var(--radius)_-_1px)] p-[3px] text-foreground group-data-horizontal/tabs:h-9 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none',
		variants: {
			variant: {
				default: 'gap-2 bg-surface-high p-1 group-data-horizontal/tabs:h-9.5',
				line: 'gap-1 bg-transparent'
			}
		},
		defaultVariants: {
			variant: 'default'
		}
	});

	export type TabsListVariant = VariantProps<typeof tabsListVariants>['variant'];
</script>

<script lang="ts">
	import { Tabs as TabsPrimitive } from 'bits-ui';
	import { MediaQuery } from 'svelte/reactivity';
	import { cn } from '$lib/utils';

	let {
		ref = $bindable(null),
		variant = 'default',
		class: className,
		...restProps
	}: TabsPrimitive.ListProps & {
		variant?: TabsListVariant;
	} = $props();

	const reducedMotion = new MediaQuery('prefers-reduced-motion: reduce');

	$effect(() => {
		const list = ref;
		if (!list) return;
		const activeTrigger = () =>
			list.querySelector<HTMLElement>('[data-slot="tabs-trigger"][data-state="active"]');
		let current = activeTrigger();
		const observer = new MutationObserver(() => {
			const previous = current;
			current = activeTrigger();
			if (!previous?.isConnected || !current || previous === current || reducedMotion.current)
				return;
			const from = previous.getBoundingClientRect();
			const to = current.getBoundingClientRect();
			current.querySelector('[data-slot="tabs-indicator"]')?.animate(
				{
					translate: [`${from.left - to.left}px ${from.top - to.top}px`, '0 0'],
					width: [`${from.width}px`, `${to.width}px`],
					height: [`${from.height}px`, `${to.height}px`]
				},
				{ duration: 250, easing: 'cubic-bezier(0.33, 1, 0.68, 1)' }
			);
		});
		observer.observe(list, { subtree: true, childList: true, attributeFilter: ['data-state'] });
		return () => observer.disconnect();
	});
</script>

<TabsPrimitive.List
	bind:ref
	data-slot="tabs-list"
	data-variant={variant}
	class={cn(tabsListVariants({ variant }), className)}
	{...restProps}
/>
