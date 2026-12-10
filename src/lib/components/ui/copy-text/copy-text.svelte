<script lang="ts" module>
	import { tv, type VariantProps } from 'tailwind-variants';

	export const copyTextVariants = tv({
		variants: {
			variant: {
				background: 'bg-surface-high font-mono text-[0.875em] text-foreground',
				ghost: '-mx-[0.3em]',
				link: 'not-disabled:active:scale-100'
			},
			copied: {
				true: 'text-green-700 dark:text-green-400'
			}
		},
		compoundVariants: [
			{
				variant: ['background', 'ghost'],
				class:
					'cursor-pointer rounded px-[0.3em] py-[0.15em] transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50'
			},
			{ variant: ['background', 'ghost'], copied: true, class: 'bg-green-700/10' }
		],
		defaultVariants: {
			variant: 'background',
			copied: false
		}
	});

	export type CopyTextVariant = VariantProps<typeof copyTextVariants>['variant'];
</script>

<script lang="ts">
	import { UseClipboard } from '$lib/hooks/use-clipboard.svelte.js';
	import { Button } from '$lib/components/ui/button';
	import * as Tooltip from '$lib/components/ui/tooltip';
	import { cn } from '$lib/utils';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		variant = 'background',
		label = 'Copy',
		copiedLabel = 'Copied!',
		class: className,
		children,
		...restProps
	}: HTMLAttributes<HTMLElement> & {
		variant?: CopyTextVariant;
		label?: string;
		copiedLabel?: string;
	} = $props();

	let ref = $state<HTMLElement | null>(null);
	let open = $state(false);

	const clipboard = new UseClipboard();
	const copied = $derived(clipboard.status === 'success');
	const classes = $derived(cn(copyTextVariants({ variant, copied }), className));

	async function copy() {
		await clipboard.copy(ref?.innerText ?? '');
		open = true;
	}

	function onkeydown(event: KeyboardEvent) {
		if (variant === 'link' || (event.key !== 'Enter' && event.key !== ' ')) return;
		event.preventDefault();
		copy();
	}
</script>

<Tooltip.Provider>
	<Tooltip.Root bind:open disableCloseOnTriggerClick>
		<Tooltip.Trigger bind:ref onclick={copy} {onkeydown}>
			{#snippet child({ props })}
				{#if variant === 'link'}
					<Button {...props} {...restProps} variant="link" data-slot="copy-text" class={classes}>
						{@render children?.()}
					</Button>
				{:else}
					<svelte:element
						this={variant === 'ghost' ? 'span' : 'code'}
						{...props}
						{...restProps}
						role="button"
						data-slot="copy-text"
						data-variant={variant}
						class={classes}>{@render children?.()}</svelte:element
					>
				{/if}
			{/snippet}
		</Tooltip.Trigger><Tooltip.Content>{copied ? copiedLabel : label}</Tooltip.Content>
	</Tooltip.Root>
</Tooltip.Provider>
