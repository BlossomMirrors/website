<script lang="ts" module>
	import blossomLogo from '$lib/assets/blossom/logo.svg';

	const fullSizeLength = 16;
	const minScale = 0.8;
</script>

<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import {
		BrandAssetsMenu,
		type BrandAssetsMenuLabels
	} from '$lib/components/ui/brand-assets-menu';
	import { cn } from '$lib/utils';
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	let {
		href = 'https://blossom.computer',
		logo = blossomLogo,
		text = 'Blossom',
		labels,
		class: className,
		...restProps
	}: Omit<HTMLAnchorAttributes, 'children'> & {
		href?: string;
		logo?: string;
		text?: string;
		labels?: Partial<BrandAssetsMenuLabels>;
	} = $props();

	const scale = $derived(
		Math.min(1, Math.max(minScale, Math.sqrt(fullSizeLength / Math.max(text.length, 1))))
	);
</script>

<BrandAssetsMenu {labels}>
	{#snippet children({ props })}
		<Button
			{href}
			{...props}
			{...restProps}
			variant="ghost"
			data-slot="logo"
			style="--logo-scale: {scale}"
			class={cn(
				'px-2 py-5 font-serif text-[length:calc(var(--text-lg)*var(--logo-scale))] italic',
				className
			)}
		>
			{#if logo}
				<img src={logo} alt="" class="size-[calc(var(--spacing)*8*var(--logo-scale))] shrink-0" />
			{/if}
			<span class="truncate">{text}</span>
		</Button>
	{/snippet}
</BrandAssetsMenu>
