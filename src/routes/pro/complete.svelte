<script lang="ts">
	import IconPhoto from '@tabler/icons-svelte/icons/photo';
	import IconApps from '@tabler/icons-svelte/icons/apps';
	import IconLockOpen from '@tabler/icons-svelte/icons/lock-open';
	import * as m from '$lib/paraglide/messages';
	import SplitSection from '$lib/components/page/split-section.svelte';
	import Card from '$lib/components/cards/card.svelte';
	import SettingRow from '$lib/components/elements/setting-row.svelte';

	const rows = [
		{ icon: IconPhoto, label: m.pro_complete1_label(), description: m.pro_complete1_hint() },
		{ icon: IconApps, label: m.pro_complete2_label(), description: m.pro_complete2_hint() },
		{ icon: IconLockOpen, label: m.pro_complete3_label(), description: m.pro_complete3_hint() }
	];
</script>

<SplitSection reverse size="md" title={m.pro_complete_h2()} body={m.pro_complete_body()}>
	{#snippet aside()}
		<Card class="gap-4 p-6">
			<p class="text-sm font-medium text-text-tertiary">{m.pro_complete_card_label()}</p>
			<div class="flex flex-col gap-2" inert>
				{#each rows as row (row.label)}
					<SettingRow icon={row.icon} label={row.label} description={row.description} />
				{/each}
			</div>
		</Card>
	{/snippet}
</SplitSection>
