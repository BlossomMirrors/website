<script lang="ts">
	import FeatureSection from '$lib/components/page/feature-section.svelte';
	import Plate from '$lib/components/panels/plate.svelte';
	import IconBrandWindows from '@tabler/icons-svelte/icons/brand-windows';
	import { Window } from '$lib/components/ui/window';
	import { cn } from '$lib/utils';
	import * as m from '$lib/paraglide/messages';

	// Cascaded like windows opened one after another
	const apps = [
		{ name: 'Microsoft Word', place: 'top-[16%] left-[6%] w-[64%]' },
		{ name: 'Adobe Photoshop', place: 'top-[38%] left-[18%] w-[64%]' },
		{ name: 'Affinity Photo', place: 'top-[60%] left-[30%] w-[64%]' }
	];
</script>

{#snippet windowsLogo()}
	<IconBrandWindows class="size-4 text-[#0078d4]" />
{/snippet}

<FeatureSection
	align="right"
	title={[m.arcp_win_title1(), m.arcp_win_title2()]}
	body={m.arcp_win_body()}
>
	<Plate tone="sky" drift={false} class="max-sm:aspect-square sm:aspect-[4/3] lg:aspect-[4/3]">
		{#each apps as app, i (app.name)}
			<div class={cn('absolute drop-shadow-xl', app.place)}>
				<Window title={app.name} icon={windowsLogo} class="aspect-auto bg-card">
					<div class="flex items-center gap-3 py-2">
						<span
							class="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#0078d4]/10 text-[#0078d4]"
						>
							<IconBrandWindows class="size-5" />
						</span>
						<span class="flex min-w-0 flex-col">
							<span class="truncate font-semibold">{app.name}</span>
							{#if i === apps.length - 1}
								<span class="truncate text-sm text-muted-foreground">{m.arc_winapps_running()}</span
								>
							{:else}
								<span class="h-2 w-24 rounded-full bg-muted"></span>
							{/if}
						</span>
					</div>
				</Window>
			</div>
		{/each}
	</Plate>
</FeatureSection>
