<script lang="ts">
	import IconLock from '@tabler/icons-svelte/icons/lock';
	import FeatureSection from '$lib/components/page/feature-section.svelte';
	import AnimatedButton from '$lib/components/elements/animated-button.svelte';
	import Plate from '$lib/components/panels/plate.svelte';
	import { Switch } from '$lib/components/ui/switch';
	import { Window } from '$lib/components/ui/window';
	import { AppIcon } from '$lib/components/ui/app-icon';
	import { arcApi } from '$lib/components/ui/arc-app';
	import * as m from '$lib/paraglide/messages';

	// The rules Arc reads from the Policy Manager
	const rules = [
		{ label: m.arcp_org_allowlist(), on: true },
		{ label: m.arcp_org_install(), on: true },
		{ label: m.arcp_org_remove(), on: false }
	];
</script>

{#snippet proAction()}
	<AnimatedButton href="/pro" variant="primary">{m.learn_more()}</AnimatedButton>
{/snippet}

<FeatureSection
	align="left"
	title={[m.arcp_org_title1(), m.arcp_org_title2()]}
	body={m.arcp_org_body()}
	actions={proAction}
>
	<Plate drift={false} class="max-sm:aspect-[3/4] sm:aspect-[4/3] lg:aspect-[4/3]">
		<div class="absolute inset-x-[8%] top-[16%] flex flex-col gap-4">
			<Window title={m.arcp_org_policies()} class="aspect-auto bg-card text-foreground select-none">
				<div class="flex flex-col gap-1.5" inert>
					{#each rules as rule (rule.label)}
						<div class="flex items-center gap-3 rounded-md bg-surface-highest px-3 py-2.5 text-sm">
							<span class="flex-1">{rule.label}</span>
							<Switch checked={rule.on} />
						</div>
					{/each}
				</div>
			</Window>
			<!-- What a user sees in Arc when an app isn't on the list -->
			<div
				class="ms-[12%] flex items-center gap-3 rounded-xl bg-card p-3 text-sm text-foreground shadow-2xl"
			>
				<AppIcon src={`${arcApi}/com.spotify.Client/icon`} class="size-10" />
				<span class="flex min-w-0 flex-1 flex-col">
					<span class="font-semibold">Spotify</span>
					<span class="flex items-center gap-1.5 text-muted-foreground">
						<IconLock class="size-3.5 shrink-0" />
						<span class="truncate">{m.arcp_org_toast()}</span>
					</span>
				</span>
			</div>
		</div>
	</Plate>
</FeatureSection>
