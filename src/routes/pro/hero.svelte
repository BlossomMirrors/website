<script lang="ts">
	import IconApps from '@tabler/icons-svelte/icons/apps';
	import IconRefresh from '@tabler/icons-svelte/icons/refresh';
	import IconLock from '@tabler/icons-svelte/icons/lock';
	import { Button } from '$lib/components/ui/button';
	import { MiniWindow } from '$lib/components/ui/mini-window';
	import SectionHeader from '$lib/components/typography/section-header.svelte';
	import SettingRow from '$lib/components/elements/setting-row.svelte';
	import * as m from '$lib/paraglide/messages';

	const rules = [
		{ icon: IconRefresh, label: m.home_hero_pro_reset(), description: m.pro_rule_reset_hint() },
		{ icon: IconLock, label: m.home_hero_pro_settings(), description: m.pro_rule_settings_hint() },
		{ icon: IconApps, label: m.home_hero_pro_apps(), description: m.pro_rule_apps_hint() }
	];
</script>

<section class="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:gap-20">
	<SectionHeader
		level={1}
		size="xl"
		title={['BlossomOS Pro.', m.pro_h1_2()]}
		body={m.pro_hero_body()}
	>
		{#snippet actions()}
			<Button href="https://discord.gg/dTqsBdxvNr" variant="primary">{m.pro_notify()}</Button>
			<Button href="/downloads">{m.cta_download()}</Button>
		{/snippet}
	</SectionHeader>

	<MiniWindow title="BlossomOS Pro" class="max-w-md justify-self-center lg:justify-self-end">
		<div class="flex flex-col gap-4">
			<p class="text-sm font-medium text-text-tertiary">{m.pro_policies_card_label()}</p>
			<div class="flex flex-col gap-2">
				{#each rules as rule (rule.label)}
					<SettingRow icon={rule.icon} label={rule.label} description={rule.description} />
				{/each}
			</div>
		</div>
	</MiniWindow>
</section>
