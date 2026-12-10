<script lang="ts">
	import { Switch as SwitchPrimitive } from 'bits-ui';
	import { cn } from '$lib/utils';

	let {
		ref = $bindable(null),
		checked = $bindable(false),
		class: className,
		...restProps
	}: SwitchPrimitive.RootProps = $props();
</script>

<SwitchPrimitive.Root
	bind:ref
	bind:checked
	data-slot="switch"
	class={cn(
		'group relative inline-flex h-5 w-8.25 shrink-0 cursor-pointer items-center overflow-hidden rounded-full bg-surface-base inset-ring inset-ring-border outline-none',
		'before:invisible before:absolute before:inset-y-0 before:left-0 before:w-5 before:rounded-full before:bg-primary before:transition-[width,visibility] before:duration-200 before:ease-[cubic-bezier(0.5,1.45,0.5,1)]',
		'focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:before:visible data-[state=checked]:before:w-full',
		className
	)}
	{...restProps}
>
	<SwitchPrimitive.Thumb
		class="pointer-events-none flex size-3.5 translate-x-0.5 items-center justify-center rounded-full bg-button transition-transform duration-200 ease-[cubic-bezier(0.5,1.45,0.5,1)] data-[state=checked]:translate-x-4 dark:bg-foreground"
	>
		<svg
			viewBox="0 0 16 16"
			fill="currentColor"
			class="size-2.25 text-neutral-400 group-data-[state=checked]:hidden"
		>
			<polygon points="1.87,4.13 11.87,14.13 14.13,11.87 4.13,1.87" />
			<polygon points="11.87,1.87 1.87,11.87 4.13,14.13 14.13,4.13" />
		</svg>
		<svg
			viewBox="0 0 16 16"
			fill="currentColor"
			class="hidden size-2.25 text-primary-300 group-data-[state=checked]:block"
		>
			<polygon points="1.50,9.68 5.20,13.48 7.20,11.52 3.50,7.72" />
			<polygon points="7.33,13.33 14.63,3.33 12.37,1.67 5.07,11.67" />
			<circle cx="6.2" cy="12.5" r="1.4" />
		</svg>
	</SwitchPrimitive.Thumb>
</SwitchPrimitive.Root>
