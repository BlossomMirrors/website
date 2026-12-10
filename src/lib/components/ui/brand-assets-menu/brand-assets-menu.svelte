<script lang="ts" module>
	import blossomLogoSvg from '$lib/assets/blossom/logo.svg?raw';
	import { getContext, setContext } from 'svelte';

	export type BrandAssetsMenuLabels = {
		copyIcon: string;
		brandGuidelines: string;
	};

	export const brandAssetsMenuLabels: BrandAssetsMenuLabels = {
		copyIcon: 'Copy Icon as SVG',
		brandGuidelines: 'Brand Guidelines'
	};

	export type BrandAssetsMenuDefaults = { brandGuidelinesURL?: string };

	const defaultsKey = Symbol('brand-assets-menu-defaults');

	export function setBrandAssetsMenuDefaults(defaults: BrandAssetsMenuDefaults) {
		setContext(defaultsKey, defaults);
	}
</script>

<script lang="ts">
	import * as ContextMenu from '$lib/components/ui/context-menu';
	import IconSquareDashed from '@tabler/icons-svelte/icons/square-dashed';
	import type { ComponentProps, Snippet } from 'svelte';

	const defaults = getContext<BrandAssetsMenuDefaults | undefined>(defaultsKey);

	let {
		icon,
		iconSVG = blossomLogoSvg,
		brandGuidelinesURL = defaults?.brandGuidelinesURL ?? 'https://ui.blossom.computer',
		labels,
		open = $bindable(false),
		contentProps,
		children
	}: {
		icon?: Snippet;
		iconSVG?: string;
		brandGuidelinesURL?: string;
		labels?: Partial<BrandAssetsMenuLabels>;
		open?: boolean;
		contentProps?: Partial<ComponentProps<typeof ContextMenu.Content>>;
		children: Snippet<[{ props: Record<string, unknown> }]>;
	} = $props();

	const l = $derived({ ...brandAssetsMenuLabels, ...labels });
</script>

<ContextMenu.Root bind:open>
	<ContextMenu.Trigger>
		{#snippet child({ props })}
			{@render children({ props: { ...props, tabindex: undefined } })}
		{/snippet}
	</ContextMenu.Trigger>

	<ContextMenu.Content class="w-fit" {...contentProps}>
		{#if iconSVG}
			<ContextMenu.Item onSelect={() => navigator.clipboard.writeText(iconSVG)}>
				{#if icon}
					{@render icon()}
				{:else}
					<img src="data:image/svg+xml,{encodeURIComponent(iconSVG)}" alt="" class="size-4" />
				{/if}
				{l.copyIcon}
			</ContextMenu.Item>
		{/if}
		{#if iconSVG && brandGuidelinesURL}
			<ContextMenu.Separator />
		{/if}
		{#if brandGuidelinesURL}
			<ContextMenu.Item>
				{#snippet child({ props })}
					<a {...props} href={brandGuidelinesURL} target="_blank" rel="noreferrer">
						<IconSquareDashed />
						{l.brandGuidelines}
					</a>
				{/snippet}
			</ContextMenu.Item>
		{/if}
	</ContextMenu.Content>
</ContextMenu.Root>
