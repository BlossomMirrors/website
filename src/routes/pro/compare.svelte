<script lang="ts">
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import * as m from '$lib/paraglide/messages';
	import Section from '$lib/components/page/section.svelte';
	import TextLink from '$lib/components/elements/text-link.svelte';
	import IconCheck from '@tabler/icons-svelte/icons/check';

	type Cell = string | true;

	const rows: { label: string; pro: Cell; hub: Cell }[] = [
		{ label: m.pro_compare_for(), pro: m.pro_compare_for_pro(), hub: m.pro_compare_for_hub() },
		{
			label: m.pro_compare_computers(),
			pro: m.pro_compare_computers_pro(),
			hub: m.pro_compare_computers_hub()
		},
		{
			label: m.pro_compare_managed(),
			pro: m.pro_compare_managed_pro(),
			hub: m.pro_compare_managed_hub()
		},
		{ label: m.pro_compare_policies(), pro: true, hub: true },
		{ label: m.pro_compare_support(), pro: true, hub: true },
		{ label: m.pro_compare_release(), pro: 'Q1 2027', hub: '2027' }
	];
</script>

{#snippet cell(value: Cell)}
	{#if value === true}
		<IconCheck class="size-5 text-marketing-primary dark:text-link" stroke={2.5} />
		<span class="sr-only">{m.pro_compare_included()}</span>
	{:else}
		{value}
	{/if}
{/snippet}

<Section title={m.pro_compare_h2()} body={m.pro_compare_body()}>
	<div class="flex flex-col gap-6">
		<div class="overflow-x-auto rounded-lg bg-surface-high">
			<table class="w-full text-left text-sm sm:text-base">
				<thead>
					<tr class="border-b border-surface-highest">
						<th class="w-1/4 px-3 py-4 font-normal sm:px-6"
							><span class="sr-only">{m.pro_compare_h2()}</span></th
						>
						<th class="w-3/8 px-3 py-4 font-serif text-lg font-normal sm:px-6 sm:text-xl"
							>BlossomOS Pro</th
						>
						<th class="w-3/8 px-3 py-4 font-serif text-lg font-normal sm:px-6 sm:text-xl"
							>Blossom Hub</th
						>
					</tr>
				</thead>
				<tbody>
					{#each rows as row (row.label)}
						<tr class="border-b border-surface-highest last:border-b-0">
							<th
								scope="row"
								class="px-3 py-4 align-top text-xs font-medium text-text-tertiary sm:px-6 sm:text-sm"
							>
								{row.label}
							</th>
							<td class="px-3 py-4 align-top leading-relaxed sm:px-6">{@render cell(row.pro)}</td>
							<td class="px-3 py-4 align-top leading-relaxed sm:px-6">{@render cell(row.hub)}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<TextLink href="/hub" tone="primary" class="inline-flex items-center gap-1 self-start">
			{m.pro_compare_hub_link()}
			<ArrowRightIcon class="size-4" />
		</TextLink>
	</div>
</Section>
