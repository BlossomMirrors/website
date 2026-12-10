<script lang="ts">
	import { Select as SelectPrimitive } from 'bits-ui';
	import IconChevronUp from '@tabler/icons-svelte/icons/chevron-up';
	import { cn, type WithoutChildrenOrChild } from '$lib/utils';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: WithoutChildrenOrChild<SelectPrimitive.ScrollUpButtonProps> = $props();
</script>

<SelectPrimitive.ScrollUpButton
	bind:ref
	data-slot="select-scroll-up-button"
	class={cn('z-10 flex cursor-default items-center justify-center py-1 *:[svg]:size-4', className)}
	{...restProps}
>
	<IconChevronUp stroke={1.25} />
</SelectPrimitive.ScrollUpButton>
