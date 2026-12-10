<script lang="ts">
	import { resolve } from '$app/paths';
	import { cn } from '$lib/utils';
	import * as m from '$lib/paraglide/messages';
	import * as Card from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import IconChevronRight from '@tabler/icons-svelte/icons/chevron-right';
	import * as Desktop from '$lib/components/desktop';
	import acrobat from '$lib/assets/apps/acrobat.webp';
	import { featuredApps, storeApps } from '$lib/components/desktop/arc-store-apps';
	import arc from '$lib/assets/apps/arc.svg';
	import dolphin from '$lib/assets/apps/dolphin.svg';
	import settings from '$lib/assets/apps/settings.svg';
	import rays from '$lib/assets/blossom/rays.webp';
	import raysDark from '$lib/assets/blossom/rays-dark.webp';

	const taskbarApps = [
		{ icon: settings, label: 'System Settings' },
		{ id: 'org.kde.dolphin', icon: dolphin, running: true },
		{ icon: arc, label: 'Arc Store', description: 'Software Store', active: true },
		{ id: 'net.imput.helium' },
		{ id: 'org.mozilla.thunderbird' },
		{ id: 'org.libreoffice.LibreOffice' },
		{ id: 'com.valvesoftware.Steam' }
	];

	const startMenuApps = [
		{ id: 'org.gimp.GIMP' },
		{ id: 'org.blender.Blender' },
		{ id: 'com.epicgames.launcher' },
		{ id: 'com.adobe.Reader', icon: acrobat },
		{ id: 'md.obsidian.Obsidian' },
		{ id: 'dev.zed.Zed' },
		{ id: 'so.notion.Notion' },
		{ id: 'pwa:com.microsoft.teams' },
		{ id: 'com.slack.Slack' },
		{ id: 'us.zoom.Zoom' },
		{ id: 'pwa:com.whatsapp.messenger' },
		{ id: 'org.audacityteam.Audacity' },
		{ id: 'com.obsproject.Studio' },
		{ id: 'com.discordapp.Discord' },
		{ id: 'com.spotify.Client' },
		{ id: 'app.borys.FigmaLinuxNext' },
		{ id: 'lutris:battlenet-standard' },
		{ id: 'com.mojang.Minecraft' }
	];

	let { startMenuOpen = false, class: className }: { startMenuOpen?: boolean; class?: string } =
		$props();
</script>

<section class={cn('flex flex-col items-center gap-6', className)}>
	<Card.Root class="w-full p-0">
		<Desktop.Root wallpaper={rays} darkWallpaper={raysDark} {startMenuOpen}>
			<Desktop.DolphinWindow class="absolute top-[7%] left-[10%] max-h-[calc(93%-5rem)] w-[52%]" />
			<Desktop.ArcWindow
				icon={arc}
				heading={m.downloads_desktop_arc_heading()}
				description={m.downloads_desktop_arc_description()}
				featured={featuredApps}
				apps={storeApps}
				class="absolute top-[15%] right-[10%] max-h-[calc(85%-5rem)] w-[50%]"
			/>
			<Desktop.StartMenu>
				{#each startMenuApps as app (app.id)}
					<Desktop.StartMenuApp {...app} />
				{/each}
			</Desktop.StartMenu>
			<Desktop.Taskbar>
				<Desktop.Start />
				{#each taskbarApps as app (app.id ?? app.label)}
					<Desktop.App {...app} />
				{/each}
				<Desktop.Tray />
				<Desktop.Clock />
			</Desktop.Taskbar>
		</Desktop.Root>
	</Card.Root>
	<Button
		href={resolve('/screenshots')}
		variant="ghost"
		size="sm"
		class="text-marketing-primary dark:text-link"
	>
		{m.downloads_desktop_see_more()}
		<IconChevronRight />
	</Button>
</section>
