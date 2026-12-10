<script lang="ts">
	import { Tabs as TabsPrimitive } from 'bits-ui';
	import { cn } from '$lib/utils';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: TabsPrimitive.TriggerProps = $props();
</script>

<TabsPrimitive.Trigger
	bind:ref
	data-slot="tabs-trigger"
	class={cn(
		"group/tabs-trigger relative isolate inline-flex h-[calc(100%_-_1px)] flex-1 items-center justify-center gap-1.5 rounded-sm border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap text-foreground transition-[color,background-color,box-shadow] duration-350 ease-out-quint group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start not-data-active:hover:bg-surface-highest focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
		'group-data-[variant=default]/tabs-list:h-full group-data-[variant=default]/tabs-list:min-w-19.25 group-data-[variant=default]/tabs-list:px-2.75',
		'group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent',
		'data-active:font-semibold data-active:text-primary-300',
		className
	)}
	{...restProps}
>
	<span
		data-slot="tabs-indicator"
		class="absolute -top-px -left-px -z-10 hidden h-[calc(100%_+_2px)] w-[calc(100%_+_2px)] rounded-[inherit] bg-primary-300/15 group-data-[variant=line]/tabs-list:bg-transparent group-data-active/tabs-trigger:block after:absolute after:bg-foreground after:opacity-0 group-data-[variant=line]/tabs-list:after:opacity-100 group-data-horizontal/tabs:after:inset-x-px group-data-horizontal/tabs:after:-bottom-1 group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-px group-data-vertical/tabs:after:-right-0.75 group-data-vertical/tabs:after:w-0.5"
	></span>
	{@render children?.()}
</TabsPrimitive.Trigger>
