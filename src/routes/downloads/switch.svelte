<script lang="ts">
	import IconDatabase from '@tabler/icons-svelte/icons/database';
	import IconDevices from '@tabler/icons-svelte/icons/devices';
	import IconUsb from '@tabler/icons-svelte/icons/usb';
	import IconFolder from '@tabler/icons-svelte/icons/folder';
	import IconApps from '@tabler/icons-svelte/icons/apps';
	import IconWorld from '@tabler/icons-svelte/icons/world';
	import IconPalette from '@tabler/icons-svelte/icons/palette';
	import IconDeviceDesktopCog from '@tabler/icons-svelte/icons/device-desktop-cog';
	import IconUserCircle from '@tabler/icons-svelte/icons/user-circle';
	import * as m from '$lib/paraglide/messages';
	import SplitSection from '$lib/components/page/split-section.svelte';
	import Section from '$lib/components/page/section.svelte';
	import NumberedList from '$lib/components/cards/numbered-list.svelte';
	import SettingRow from '$lib/components/elements/setting-row.svelte';
	import { MiniWindow } from '$lib/components/ui/mini-window';
	import windowsShot from '$lib/assets/switch/windows.webp?enhanced';
	import macosShot from '$lib/assets/switch/macos.webp?enhanced';

	const highlights = [
		{ icon: IconDatabase, title: m.switch_all_data_title(), body: m.switch_all_data_body() },
		{ icon: IconDevices, title: m.switch_platforms_title(), body: m.switch_platforms_body() },
		{ icon: IconUsb, title: m.switch_no_usb_title(), body: m.switch_no_usb_body() }
	];

	const parts = [
		{ icon: IconFolder, label: m.switch_feat_files_title(), hint: m.switch_feat_files_body() },
		{ icon: IconApps, label: m.switch_feat_apps_title(), hint: m.switch_feat_apps_body() },
		{ icon: IconWorld, label: m.switch_feat_browser_title(), hint: m.switch_feat_browser_body() },
		{
			icon: IconPalette,
			label: m.switch_feat_personal_title(),
			hint: m.switch_feat_personal_body()
		},
		{
			icon: IconDeviceDesktopCog,
			label: m.switch_feat_settings_title(),
			hint: m.switch_feat_settings_body()
		},
		{
			icon: IconUserCircle,
			label: m.switch_feat_account_title(),
			hint: m.switch_feat_account_body()
		}
	];

	const steps = [
		{ title: m.switch_step1_label(), body: m.switch_step1_body() },
		{ title: m.switch_step2_label(), body: m.switch_step2_body() },
		{ title: m.switch_step3_label(), body: m.switch_step3_body() }
	];
</script>

<div id="switch" class="flex scroll-mt-24 flex-col">
	<SplitSection size="md" title={['BlossomOS Switch.', m.switch_h2_2()]} body={m.switch_body()}>
		<dl class="flex flex-col gap-5">
			{#each highlights as item (item.title)}
				<div class="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-3 gap-y-1">
					<item.icon class="mt-0.5 size-5 text-text-tertiary" />
					<dt class="font-medium">{item.title}</dt>
					<dd class="col-start-2 leading-relaxed text-muted-foreground">{item.body}</dd>
				</div>
			{/each}
		</dl>

		{#snippet aside()}
			<div class="relative pb-[18%]">
				<enhanced:img
					src={windowsShot}
					alt={m.switch_windows_alt()}
					sizes="(min-width: 768px) 40vw, 82vw"
					class="w-[82%] rounded-lg shadow-lg"
				/>
				<enhanced:img
					src={macosShot}
					alt={m.switch_macos_alt()}
					sizes="(min-width: 768px) 40vw, 82vw"
					class="absolute right-0 bottom-0 w-[82%] rounded-lg shadow-xl"
				/>
			</div>
		{/snippet}
	</SplitSection>

	<SplitSection
		reverse
		size="md"
		class="mt-24"
		title={m.switch_features_h2()}
		body={m.switch_features_body()}
	>
		{#snippet aside()}
			<MiniWindow title="BlossomOS Switch" class="mx-auto max-w-lg">
				<div class="flex flex-col gap-2">
					{#each parts as part (part.label)}
						<SettingRow icon={part.icon} label={part.label} description={part.hint} />
					{/each}
				</div>
			</MiniWindow>
		{/snippet}
	</SplitSection>

	<Section size="md" class="mt-24" title={[m.switch_steps_h2_1(), m.switch_steps_h2_2()]}>
		<NumberedList items={steps} cols={3} />
	</Section>
</div>
