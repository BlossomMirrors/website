<script lang="ts" module>
	import type { Component } from 'svelte';
	import type { SVGAttributes } from 'svelte/elements';
	import FlagDe from './flags/de.svelte';
	import FlagEn from './flags/en.svelte';
	import FlagVi from './flags/vi.svelte';

	export const languageFlags: Record<string, Component<SVGAttributes<SVGSVGElement>>> = {
		en: FlagEn,
		de: FlagDe,
		vi: FlagVi
	};

	function languageName(locale: string) {
		return new Intl.DisplayNames([locale], { type: 'language' }).of(locale) ?? locale;
	}
</script>

<script lang="ts">
	import * as Select from '$lib/components/ui/select';
	import type { ComponentProps } from 'svelte';
	import { getLocale, locales, setLocale, type Locale } from '$lib/paraglide/runtime';

	let {
		label = 'Language',
		open = $bindable(false),
		contentProps,
		class: className
	}: {
		label?: string;
		open?: boolean;
		contentProps?: Partial<ComponentProps<typeof Select.Content>>;
		class?: string;
	} = $props();

	let current = $state(getLocale());
</script>

{#snippet flag(locale: string)}
	{@const Flag = languageFlags[locale]}
	{#if Flag}
		<Flag class="h-4 w-auto" />
	{:else}
		<span class="text-xs font-medium uppercase">{locale}</span>
	{/if}
{/snippet}

<Select.Root
	bind:open
	type="single"
	value={current}
	onValueChange={(value) => {
		if (!value) return;
		current = value as Locale;
		setLocale(value as Locale);
	}}
>
	<Select.Trigger class={className} aria-label={label}>
		{@render flag(current)}
	</Select.Trigger>
	<Select.Content {...contentProps}>
		<Select.Group>
			{#each locales as locale (locale)}
				<Select.Item value={locale} label={languageName(locale)}>
					<span class="flex items-center gap-2">
						{@render flag(locale)}
						{languageName(locale)}
					</span>
				</Select.Item>
			{/each}
		</Select.Group>
	</Select.Content>
</Select.Root>
