<script lang="ts">
	import FeatureSection from '$lib/components/page/feature-section.svelte';
	import { PixelTrail } from '$lib/components/ui/pixel-trail';
	import { AppIcon } from '$lib/components/ui/app-icon';
	import { arcApi } from '$lib/components/ui/arc-app';
	import IconBrandWindows from '@tabler/icons-svelte/icons/brand-windows';
	import glyphField from '$lib/assets/marketing/glyph-field.png';
	import glyphTrail from '$lib/assets/marketing/glyph-trail.png';
	import * as m from '$lib/paraglide/messages';

	const icon = (id: string) => `${arcApi}/${encodeURIComponent(id)}/icon`;

	const flathub = [
		'org.gimp.GIMP',
		'org.blender.Blender',
		'com.spotify.Client',
		'md.obsidian.Obsidian'
	];
	const web = ['pwa:com.microsoft.teams', 'pwa:com.whatsapp.messenger'];
	const games = [
		'lutris:battlenet-standard',
		'lutris:ea-app-standard',
		'lutris:ubisoft-connect-latest'
	];
</script>

<!-- Bento of the six places software comes from, after the "auf einen Blick" slide -->
<FeatureSection
	title={[m.arcp_sources_title1(), m.arcp_sources_title2()]}
	body={m.arcp_sources_body()}
>
	<div class="grid gap-4 md:grid-cols-6">
		<PixelTrail
			pixelClass="bg-marketing-secondary"
			class="flex min-h-72 flex-col justify-between gap-8 rounded-marketing bg-marketing-primary p-6 text-marketing-secondary md:col-span-4"
		>
			<div class="flex flex-col gap-2">
				<img src={glyphTrail} alt="" class="absolute top-6 right-6 w-40 max-sm:w-24" />
				<p class="font-display text-4xl leading-none font-semibold uppercase">Flathub</p>
				<p class="max-w-sm">{m.arcp_src_flathub()}</p>
			</div>
			<div class="flex gap-3">
				{#each flathub as id (id)}
					<AppIcon src={icon(id)} class="size-14 drop-shadow-lg" />
				{/each}
			</div>
		</PixelTrail>

		<div
			class="flex min-h-72 flex-col justify-between gap-8 rounded-marketing border border-border bg-linear-to-b from-card to-marketing-primary/15 p-6 md:col-span-2"
		>
			<div class="flex flex-col gap-2">
				<p class="font-display text-4xl leading-none font-semibold uppercase">
					{m.arcp_src_web_title()}
				</p>
				<p class="text-muted-foreground">{m.arcp_src_web()}</p>
			</div>
			<div class="flex gap-3">
				{#each web as id (id)}
					<AppIcon src={icon(id)} class="size-14 drop-shadow-lg" />
				{/each}
			</div>
		</div>

		<div
			class="flex min-h-72 flex-col justify-between gap-8 rounded-marketing border border-border bg-card p-6 md:col-span-2"
		>
			<div class="flex flex-col gap-2">
				<p class="font-display text-4xl leading-none font-semibold uppercase">
					{m.arcp_src_games_title()}
				</p>
				<p class="text-muted-foreground">{m.arcp_src_games()}</p>
			</div>
			<div class="flex gap-3">
				{#each games as id (id)}
					<AppIcon src={icon(id)} class="size-14 drop-shadow-lg" />
				{/each}
			</div>
		</div>

		<div
			class="flex min-h-72 flex-col justify-between gap-8 rounded-marketing bg-neutral-950 p-6 text-white md:col-span-2"
		>
			<div class="flex flex-col gap-2">
				<p class="font-display text-4xl leading-none font-semibold uppercase">
					{m.arcp_src_windows_title()}
				</p>
				<p class="text-white/70">{m.arcp_src_windows()}</p>
			</div>
			<IconBrandWindows class="size-14 text-[#3a96dd]" stroke={1.5} />
		</div>

		<div
			class="flex min-h-72 flex-col justify-between gap-8 rounded-marketing border border-border bg-card p-6 md:col-span-2"
		>
			<div class="flex flex-col gap-2">
				<p class="font-display text-4xl leading-none font-semibold uppercase">AppImage</p>
				<p class="text-muted-foreground">{m.arcp_src_appimage()}</p>
			</div>
			<p class="font-mono text-sm text-muted-foreground">App-2.4.1-x86_64.AppImage</p>
		</div>

		<PixelTrail
			pixelClass="bg-marketing-secondary"
			class="flex min-h-72 flex-col justify-between gap-8 rounded-marketing bg-marketing-primary p-6 text-marketing-secondary md:col-span-6 md:flex-row md:items-end"
		>
			<div class="flex flex-col gap-2">
				<p class="font-display text-4xl leading-none font-semibold uppercase">
					{m.arcp_src_packages_title()}
				</p>
				<p class="max-w-sm">{m.arcp_src_packages()}</p>
			</div>
			<p class="font-display text-6xl leading-none font-semibold uppercase md:text-8xl">
				.deb <span class="opacity-40">/</span> .rpm <span class="opacity-40">/</span> Arch
			</p>
			<img src={glyphField} alt="" class="hidden w-40 xl:block" />
		</PixelTrail>
	</div>
</FeatureSection>
