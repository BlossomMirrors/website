<script lang="ts">
	import { onMount } from 'svelte';
	import IconShoppingCart from '@tabler/icons-svelte/icons/shopping-cart';
	import FeatureSection from '$lib/components/page/feature-section.svelte';
	import AnimatedButton from '$lib/components/elements/animated-button.svelte';
	import * as Desktop from '$lib/components/desktop';
	import { featuredApps, storeApps } from '$lib/components/desktop/arc-store-apps';
	import arc from '$lib/assets/apps/arc.svg';
	import * as m from '$lib/paraglide/messages';

	let { learnMore = true }: { learnMore?: boolean } = $props();

	let isLinux = $state(false);

	onMount(() => {
		isLinux = /Linux/.test(navigator.userAgent) && !/Android/.test(navigator.userAgent);
	});
</script>

{#snippet linuxNote()}
	{#if isLinux}
		<p class="flex items-start gap-2 text-sm text-muted-foreground">
			<IconShoppingCart class="mt-0.5 size-4 shrink-0" />
			{m.arc_linux()}
		</p>
	{/if}
{/snippet}

{#snippet learnMoreAction()}
	<AnimatedButton href="/arc" variant="primary">{m.learn_more()}</AnimatedButton>
{/snippet}

<FeatureSection
	align="left"
	title={[`${m.arc_header1()}.`, `${m.arc_header2()}.`]}
	body={m.arc_description()}
	extra={linuxNote}
	actions={learnMore ? learnMoreAction : undefined}
>
	<!-- Fixed 4:3 frame so the window lines up with the Design plate below -->
	<div class="aspect-[4/3] drop-shadow-2xl">
		<Desktop.ArcWindow
			icon={arc}
			heading={m.downloads_desktop_arc_heading()}
			description={m.downloads_desktop_arc_description()}
			featured={featuredApps}
			apps={storeApps}
			class="h-full"
		/>
	</div>
</FeatureSection>
