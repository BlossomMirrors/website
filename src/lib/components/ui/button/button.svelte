<script lang="ts" module>
	import { tv, type VariantProps } from 'tailwind-variants';

	export const buttonVariants = tv({
		base: 'relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-button text-sm font-normal whitespace-nowrap transition-[color,background-color,box-shadow] duration-350 ease-out-quint outline-none focus-visible:ring-3 focus-visible:ring-ring/50 not-disabled:active:scale-97 disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 *:[svg]:pointer-events-none *:[svg]:size-4 *:[svg]:shrink-0',
		variants: {
			variant: {
				default:
					'bg-button font-semibold text-button-foreground shadow-button not-disabled:hover:bg-button-hover',
				primary:
					'bg-primary-300/15 font-semibold text-primary-300 shadow-button duration-450 not-disabled:hover:bg-primary-300/25',
				destructive:
					'bg-destructive font-semibold text-destructive-foreground shadow-button duration-450 not-disabled:hover:bg-destructive/85 focus-visible:ring-destructive/30',
				secondary:
					'bg-secondary text-secondary-foreground shadow-button not-disabled:hover:bg-button-hover',
				outline:
					'border bg-background shadow-xs not-disabled:hover:bg-muted not-disabled:hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:not-disabled:hover:bg-input/50',
				ghost: 'text-foreground not-disabled:hover:bg-muted',
				link: 'text-link underline-offset-4 underline decoration-dotted not-disabled:hover:decoration-solid not-disabled:active:scale-93'
			},
			size: {
				default: 'h-9 px-4 py-2 has-[>svg]:px-3',
				xs: 'h-6 gap-1 px-2 text-xs *:[svg]:size-3',
				sm: 'h-8 gap-1.5 px-3 has-[>svg]:px-2.5',
				lg: 'h-11 gap-1.25 px-6 text-md has-[>svg]:px-4 *:[svg]:size-6.5',
				icon: 'size-9',
				'icon-sm': 'size-8',
				'icon-lg': 'size-10'
			}
		},
		defaultVariants: {
			variant: 'default',
			size: 'default'
		},
		compoundVariants: [{ variant: 'link', class: 'px-0 has-[>svg]:px-0' }]
	});

	const blossomHost = /^(?:.+\.)?(?:blossom\.computer|blossomos\.org)$/i;

	function isExternal(href: string | null | undefined) {
		const host = href?.match(/^https?:\/\/([^/?#:]+)/i)?.[1];
		return !!host && !blossomHost.test(host);
	}

	export type ButtonVariant = VariantProps<typeof buttonVariants>['variant'];
	export type ButtonSize = VariantProps<typeof buttonVariants>['size'];
</script>

<script lang="ts">
	import { cn } from '$lib/utils';
	import IconExternalLink from '@tabler/icons-svelte/icons/external-link';
	import type { HTMLAnchorAttributes, HTMLAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	let {
		ref = $bindable(null),
		variant,
		size,
		href,
		target,
		rel,
		type,
		disabled,
		child,
		children,
		class: className,
		onpointerdown,
		...restProps
	}: HTMLAnchorAttributes &
		Omit<HTMLButtonAttributes, keyof HTMLAttributes<HTMLButtonElement> | 'type'> &
		VariantProps<typeof buttonVariants> & {
			child?: Snippet<[{ props: Record<string, unknown> }]>;
			ref?: HTMLElement | null;
		} = $props();

	type Ripple = { id: number; x: number; y: number; size: number };
	let ripples = $state<Ripple[]>([]);
	let nextId = 0;

	function handlePointerDown(e: PointerEvent) {
		if (variant !== 'link' && !disabled) {
			const target = e.currentTarget as HTMLElement;
			const rect = target.getBoundingClientRect();
			const x = e.clientX - rect.left;
			const y = e.clientY - rect.top;
			const size = Math.max(rect.width, rect.height) * 2;
			const id = nextId++;
			ripples = [...ripples, { id, x, y, size }];
			setTimeout(() => {
				ripples = ripples.filter((r) => r.id !== id);
			}, 600);
		}
		onpointerdown?.(e as PointerEvent & { currentTarget: EventTarget & HTMLAnchorElement });
	}

	const mergedProps = $derived({
		'data-slot': 'button',
		...restProps,
		class: cn(buttonVariants({ variant, size }), className)
	});

	const external = $derived(variant === 'link' && isExternal(href));
	const linkTarget = $derived(target ?? (external ? '_blank' : undefined));
	const linkRel = $derived(rel ?? (external ? 'noopener noreferrer' : undefined));

	const rippleColorClass = $derived(variant === 'destructive' ? 'bg-foreground' : 'bg-primary');
</script>

{#snippet content()}
	{@render children?.()}{#if external}<span class="whitespace-nowrap"
			>&#8288;<IconExternalLink class="ms-1 inline size-[1em] align-[-0.125em]" /></span
		>{/if}{#each ripples as ripple (ripple.id)}
		<span
			data-slot="button-ripple"
			class="{rippleColorClass} decoration-s pointer-events-none absolute -translate-1/2 animate-in rounded-full opacity-0 duration-600 ease-[ease-out] fade-in-35 zoom-in"
			style="left: {ripple.x}px; top: {ripple.y}px; width: {ripple.size}px; height: {ripple.size}px;"
		></span>
	{/each}
{/snippet}

{#if child}
	{@render child({
		props: { ...mergedProps, href, target: linkTarget, rel: linkRel, type, disabled }
	})}
{:else if href}
	<a
		{...mergedProps}
		{type}
		href={disabled ? undefined : href}
		target={linkTarget}
		rel={linkRel}
		aria-disabled={disabled || undefined}
		role={disabled ? 'link' : undefined}
		tabindex={disabled ? -1 : restProps.tabindex}
		bind:this={ref}
		onpointerdown={handlePointerDown}
	>
		{@render content()}
	</a>
{:else if children}
	<button
		{...mergedProps as HTMLButtonAttributes}
		type={type as HTMLButtonAttributes['type']}
		{disabled}
		bind:this={ref}
		onpointerdown={handlePointerDown}
	>
		{@render content()}
	</button>
{/if}
