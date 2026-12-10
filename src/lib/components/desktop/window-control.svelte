<script lang="ts">
	import { cn } from '$lib/utils.js';

	type ControlType = 'minimize' | 'maximize' | 'close';

	let {
		type,
		hovered = $bindable(),
		class: className = ''
	}: {
		type: ControlType;
		hovered?: ControlType;
		class?: string;
	} = $props();

	const control =
		'flex size-4.5 items-center justify-center rounded-[3px] border border-transparent text-text-primary transition-colors duration-150 ease-in-out';
	const neutralControl = cn(
		control,
		'group-data-hovered/control:border-text-primary/8 group-data-hovered/control:bg-text-primary/10 group-active/control:border-transparent! group-active/control:bg-text-primary/22! dark:group-data-hovered/control:border-text-primary/15 dark:group-data-hovered/control:bg-text-primary/20 dark:group-active/control:border-transparent! dark:group-active/control:bg-text-primary/10!'
	);
	const closeControl = cn(
		control,
		'group-data-hovered/control:border-destructive group-data-hovered/control:bg-destructive/70 group-data-hovered/control:text-destructive-foreground group-active/control:border-transparent! group-active/control:bg-destructive/60!'
	);
</script>

<button
	type="button"
	class={cn('group/control flex cursor-default items-center justify-center', className)}
	data-hovered={hovered === type || undefined}
	onmouseenter={() => (hovered = type)}
	onmouseleave={() => (hovered = undefined)}
>
	<div class={type === 'close' ? closeControl : neutralControl}>
		{#if type === 'minimize'}
			<svg
				class="size-2.5"
				viewBox="4 4 16 16"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
			>
				<path d="M5 12H19" />
			</svg>
		{:else if type === 'maximize'}
			<svg
				class="size-2.5"
				viewBox="2 2 20 20"
				fill="none"
				stroke="currentColor"
				stroke-width="2.5"
			>
				<rect x="3.25" y="3.25" width="17.5" height="17.5" rx="2.5" />
			</svg>
		{:else}
			<svg
				class="size-2.25"
				viewBox="5 5 14 14"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
			>
				<path d="M6 6L18 18M18 6L6 18" />
			</svg>
		{/if}
	</div>
</button>
