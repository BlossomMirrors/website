<script lang="ts">
	import { Select as SelectPrimitive } from 'bits-ui';
	import IconChevronDown from '@tabler/icons-svelte/icons/chevron-down';
	import { cn, type WithoutChildrenOrChild } from '$lib/utils';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: WithoutChildrenOrChild<SelectPrimitive.ScrollDownButtonProps> = $props();
</script>

<SelectPrimitive.ScrollDownButton
	bind:ref
	data-slot="select-scroll-down-button"
	class={cn('z-10 flex cursor-default items-center justify-center py-1 *:[svg]:size-4', className)}
	{...restProps}
>
	<IconChevronDown stroke={1.25} />
</SelectPrimitive.ScrollDownButton>
