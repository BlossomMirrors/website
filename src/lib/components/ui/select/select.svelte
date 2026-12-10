<script lang="ts">
	import { Select as SelectPrimitive } from 'bits-ui';
	import { setSelectPlacement } from './select-placement.svelte.js';

	let {
		open = $bindable(false),
		value = $bindable(),
		...restProps
	}: SelectPrimitive.RootProps = $props();

	setSelectPlacement();
</script>

<SelectPrimitive.Root bind:open bind:value={value as never} {...restProps} />
