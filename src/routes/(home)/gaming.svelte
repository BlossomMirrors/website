<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { reveal } from '$lib/actions/reveal';
	import { AppIcon } from '$lib/components/ui/app-icon';
	import { arcApi } from '$lib/components/ui/arc-app';
	import { Badge } from '$lib/components/ui/badge';
	import AmbientVideo from '$lib/components/media/ambient-video.svelte';
	import SplitSection from '$lib/components/page/split-section.svelte';
	import googlePlayGames from '$lib/assets/apps/google-play-games.svg';

	// Not in the Arc Store yet, so it brings its own icon
	const launchers: { id: string; name: string; icon?: string }[] = [
		{ id: 'com.valvesoftware.Steam', name: 'Steam' },
		{ id: 'com.epicgames.launcher', name: 'Epic Games' },
		{ id: 'com.mojang.Minecraft', name: 'Minecraft' },
		{ id: 'lutris:battlenet-standard', name: 'Battle.net' },
		{ id: 'lutris:ubisoft-connect-latest', name: 'Ubisoft Connect' },
		{ id: 'lutris:ea-app-standard', name: 'EA app' },
		{ id: 'io.itch.itch', name: 'itch.io' },
		{ id: 'google-play-games', name: m.gaming_google_play_games(), icon: googlePlayGames },
		{ id: 'net.lutris.Lutris', name: 'Lutris' }
	];
</script>

<SplitSection
	title={[m.gaming_header1(), m.gaming_header2()]}
	body={m.gaming_description()}
	class="py-10 md:py-16"
	splitClass="md:gap-16"
>
	<div class="flex flex-wrap gap-2" use:reveal={100}>
		{#each launchers as launcher (launcher.id)}
			<Badge variant="secondary">
				<AppIcon
					src={launcher.icon ?? `${arcApi}/${encodeURIComponent(launcher.id)}/icon`}
					data-icon="inline-start"
					class="size-4"
				/>
				{launcher.name}
			</Badge>
		{/each}
	</div>

	{#snippet aside()}
		<AmbientVideo src="/gaming.webm" />
	{/snippet}
</SplitSection>
