<script lang="ts">
	import FeatureSection from '$lib/components/page/feature-section.svelte';
	import ShieldCheckIcon from '@lucide/svelte/icons/shield-check';
	import SearchCheckIcon from '@lucide/svelte/icons/search-check';
	import RefreshCwIcon from '@lucide/svelte/icons/refresh-cw';
	import * as m from '$lib/paraglide/messages';

	const points = [
		{ icon: ShieldCheckIcon, title: m.arcp_safe_sandbox_title(), body: m.arcp_safe_sandbox() },
		{ icon: SearchCheckIcon, title: m.arcp_safe_flathub_title(), body: m.arcp_safe_flathub() },
		{ icon: RefreshCwIcon, title: m.arcp_safe_updates_title(), body: m.arcp_safe_updates() }
	];
</script>

<FeatureSection title={[m.arcp_safe_title1(), m.arcp_safe_title2()]} body={m.arcp_safe_body()}>
	<!-- Round icon and bold title in a card, like the problem slide of the deck -->
	<ul class="grid gap-4 md:grid-cols-3">
		{#each points as { icon: Icon, title, body } (title)}
			<li class="flex flex-col gap-4 rounded-marketing border border-border bg-card p-6">
				<span
					class="flex size-14 items-center justify-center rounded-full border border-border bg-background"
				>
					<Icon class="size-6" />
				</span>
				<p class="font-serif text-3xl italic">{title}</p>
				<p class="text-muted-foreground">{body}</p>
			</li>
		{/each}
	</ul>
</FeatureSection>
