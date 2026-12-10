<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { AppIcon } from '$lib/components/ui/app-icon';
	import { arcApi } from '$lib/components/ui/arc-app';
	import { Badge } from '$lib/components/ui/badge';
	import AmbientVideo from '$lib/components/media/ambient-video.svelte';
	import Heading from '$lib/components/typography/heading.svelte';
	import Lead from '$lib/components/typography/lead.svelte';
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

<!-- Deliberately smaller than the feature sections: gaming is a bonus, not the focus -->
<section class="grid items-center gap-8 md:grid-cols-12 md:gap-10">
	<div class="flex flex-col items-start gap-6 md:col-span-6 lg:col-span-7">
		<Heading size="md" text={[m.gaming_header1(), m.gaming_header2()]} />
		<Lead>{m.gaming_description()}</Lead>
		<div class="flex flex-wrap gap-2">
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
	</div>
	<!-- The clip is 720px wide, so it never grows past that and stays sharp -->
	<div class="md:col-span-6 lg:col-span-5">
		<AmbientVideo src="/gaming.webm" />
	</div>
</section>
