<script lang="ts">
	import UsersIcon from '@lucide/svelte/icons/users';
	import PackageIcon from '@lucide/svelte/icons/package';
	import ShieldCheckIcon from '@lucide/svelte/icons/shield-check';
	import KeyIcon from '@lucide/svelte/icons/key';
	import CpuIcon from '@lucide/svelte/icons/cpu';
	import MonitorSmartphoneIcon from '@lucide/svelte/icons/monitor-smartphone';
	import RefreshCwIcon from '@lucide/svelte/icons/refresh-cw';
	import FeatureSection from '$lib/components/page/feature-section.svelte';
	import * as m from '$lib/paraglide/messages';

	// Dashboard and cloud-or-site already have sections of their own
	const features = [
		{ icon: UsersIcon, title: m.hub_feature2_title(), body: m.hub_feature2_body() },
		{ icon: PackageIcon, title: m.hub_feature3_title(), body: m.hub_feature3_body() },
		{ icon: ShieldCheckIcon, title: m.hub_feature4_title(), body: m.hub_feature4_body() },
		{ icon: KeyIcon, title: m.hub_feature5_title(), body: m.hub_feature5_body() },
		{ icon: CpuIcon, title: m.hub_feature6_title(), body: m.hub_feature6_body() },
		{ icon: MonitorSmartphoneIcon, title: m.hub_feature7_title(), body: m.hub_feature7_body() },
		{ icon: RefreshCwIcon, title: m.hub_feature9_title(), body: m.hub_feature9_body() }
	];
</script>

<FeatureSection title={m.hub_features_h2()}>
	<!-- Round icon and bold title, like the Hub slide of the deck -->
	<ul class="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
		{#each features as { icon: Icon, title, body } (title)}
			<li class="flex gap-5">
				<span
					class="flex size-14 shrink-0 items-center justify-center rounded-full border border-border bg-card"
				>
					<Icon class="size-6" />
				</span>
				<span class="flex flex-col gap-2">
					<span class="text-lg font-semibold">{title}</span>
					<span class="text-muted-foreground">{body}</span>
				</span>
			</li>
		{/each}
	</ul>
</FeatureSection>
