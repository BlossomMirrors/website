<script lang="ts">
	import type { Component, SvelteComponent } from 'svelte';
	import { cn } from '$lib/utils';
	import { Switch } from '$lib/components/ui/switch';

	let {
		icon: Icon,
		label,
		description,
		checked = $bindable(true),
		class: className
	}: {
		icon?: Component<{ class?: string }> | typeof SvelteComponent<{ class?: string }>;
		label: string;
		description?: string;
		checked?: boolean;
		class?: string;
	} = $props();
</script>

<label
	class={cn(
		'flex cursor-pointer items-center gap-3 rounded-md bg-surface-highest px-4 py-3',
		className
	)}
>
	{#if Icon}
		<Icon class="size-5 shrink-0 text-text-tertiary" />
	{/if}
	<span class="flex min-w-0 flex-1 flex-col gap-0.5">
		<span class="leading-snug">{label}</span>
		{#if description}
			<span class="text-sm leading-snug text-text-tertiary">{description}</span>
		{/if}
	</span>
	<Switch bind:checked />
</label>
