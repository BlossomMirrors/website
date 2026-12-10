<script lang="ts" module>
	import type { WithChildren } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	export type WindowPropsWithoutHTML = WithChildren & {
		title?: string;
		icon?: Snippet;
		contentClass?: string;
		hovered?: 'minimize' | 'maximize' | 'close';
	};

	export type WindowProps = HTMLAttributes<HTMLDivElement> & WindowPropsWithoutHTML;
</script>

<script lang="ts">
	import { cn } from '$lib/utils';

	let {
		children,
		class: className,
		contentClass,
		title,
		icon,
		hovered = $bindable(),
		...restProps
	}: WindowProps = $props();

	const area = 'group/control flex h-full items-center px-1.5';
	const closeArea = cn(area, 'pr-2.25');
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

<div
	class={cn(
		'flex aspect-video w-full flex-col overflow-hidden rounded-window border border-border bg-background text-foreground shadow-xl',
		className
	)}
	{...restProps}
>
	<div class="flex h-8.5 shrink-0 items-center pl-1.5">
		{#if icon}
			<div class="mr-2.25 flex size-6 shrink-0 items-center justify-center *:size-5">
				{@render icon()}
			</div>
		{/if}
		<span class="min-w-0 flex-1 truncate pb-0.5 text-sm">{title}</span>
		<div class="ml-1.5 flex h-full" aria-hidden="true">
			<div
				class={area}
				role="presentation"
				data-hovered={hovered === 'minimize' || undefined}
				onmouseenter={() => (hovered = 'minimize')}
				onmouseleave={() => (hovered = undefined)}
			>
				<div class={neutralControl}>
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
				</div>
			</div>
			<div
				class={area}
				role="presentation"
				data-hovered={hovered === 'maximize' || undefined}
				onmouseenter={() => (hovered = 'maximize')}
				onmouseleave={() => (hovered = undefined)}
			>
				<div class={neutralControl}>
					<svg
						class="size-2.5"
						viewBox="2 2 20 20"
						fill="none"
						stroke="currentColor"
						stroke-width="2.5"
					>
						<rect x="3.25" y="3.25" width="17.5" height="17.5" rx="2.5" />
					</svg>
				</div>
			</div>
			<div
				class={closeArea}
				role="presentation"
				data-hovered={hovered === 'close' || undefined}
				onmouseenter={() => (hovered = 'close')}
				onmouseleave={() => (hovered = undefined)}
			>
				<div class={closeControl}>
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
				</div>
			</div>
		</div>
	</div>
	<div class={cn('min-h-0 flex-1 p-4', contentClass)}>
		{@render children?.()}
	</div>
</div>
