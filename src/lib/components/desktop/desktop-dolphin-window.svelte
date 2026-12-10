<script lang="ts" module>
	import IconArrowLeft from "@tabler/icons-svelte/icons/arrow-left";
	import IconArrowRight from "@tabler/icons-svelte/icons/arrow-right";
	import IconChevronDown from "@tabler/icons-svelte/icons/chevron-down";
	import IconChevronRight from "@tabler/icons-svelte/icons/chevron-right";
	import IconDeviceDesktop from "@tabler/icons-svelte/icons/device-desktop";
	import IconDots from "@tabler/icons-svelte/icons/dots";
	import IconDownload from "@tabler/icons-svelte/icons/download";
	import IconFiles from "@tabler/icons-svelte/icons/files";
	import IconHome from "@tabler/icons-svelte/icons/home";
	import IconLayoutGrid from "@tabler/icons-svelte/icons/layout-grid";
	import IconMovie from "@tabler/icons-svelte/icons/movie";
	import IconMusic from "@tabler/icons-svelte/icons/music";
	import IconPhoto from "@tabler/icons-svelte/icons/photo";
	import IconSearch from "@tabler/icons-svelte/icons/search";
	import IconServer from "@tabler/icons-svelte/icons/server";
	import IconSitemap from "@tabler/icons-svelte/icons/sitemap";
	import IconTrash from "@tabler/icons-svelte/icons/trash";
	import folder from "$lib/assets/blossom/folders/folder.svg";
	import folderDesktop from "$lib/assets/blossom/folders/folder-desktop.svg";
	import folderDocuments from "$lib/assets/blossom/folders/folder-documents.svg";
	import folderDownloads from "$lib/assets/blossom/folders/folder-downloads.svg";
	import folderMusic from "$lib/assets/blossom/folders/folder-music.svg";
	import folderPictures from "$lib/assets/blossom/folders/folder-pictures.svg";
	import folderPublic from "$lib/assets/blossom/folders/folder-public.svg";
	import folderTemplates from "$lib/assets/blossom/folders/folder-templates.svg";
	import folderVideos from "$lib/assets/blossom/folders/folder-videos.svg";

	export type DolphinWindowLabels = {
		back: string;
		forward: string;
		viewMode: string;
		search: string;
		menu: string;
		places: string;
		remote: string;
		devices: string;
		home: string;
		desktop: string;
		documents: string;
		downloads: string;
		music: string;
		pictures: string;
		videos: string;
		trash: string;
		network: string;
		backups: string;
		public: string;
		templates: string;
		projects: string;
	};

	export const dolphinWindowLabels: DolphinWindowLabels = {
		back: "Back",
		forward: "Forward",
		viewMode: "View Mode",
		search: "Search",
		menu: "Menu",
		places: "Places",
		remote: "Remote",
		devices: "Devices",
		home: "Home",
		desktop: "Desktop",
		documents: "Documents",
		downloads: "Downloads",
		music: "Music",
		pictures: "Pictures",
		videos: "Videos",
		trash: "Trash",
		network: "Network",
		backups: "Backups",
		public: "Public",
		templates: "Templates",
		projects: "Projects",
	};

	const sections = [
		{
			key: "places",
			items: [
				{ key: "home", icon: IconHome },
				{ key: "desktop", icon: IconDeviceDesktop },
				{ key: "documents", icon: IconFiles },
				{ key: "downloads", icon: IconDownload },
				{ key: "music", icon: IconMusic },
				{ key: "pictures", icon: IconPhoto },
				{ key: "videos", icon: IconMovie },
				{ key: "trash", icon: IconTrash },
			],
		},
		{ key: "remote", items: [{ key: "network", icon: IconSitemap }] },
		{
			key: "devices",
			items: [
				{ key: "blossomos", icon: IconServer },
				{ key: "backups", icon: IconServer },
			],
		},
	] as const;

	const files = [
		{ key: "desktop", icon: folderDesktop },
		{ key: "documents", icon: folderDocuments },
		{ key: "downloads", icon: folderDownloads },
		{ key: "music", icon: folderMusic },
		{ key: "pictures", icon: folderPictures },
		{ key: "videos", icon: folderVideos },
		{ key: "public", icon: folderPublic },
		{ key: "templates", icon: folderTemplates },
		{ key: "projects", icon: folder },
	] as const;
</script>

<script lang="ts">
	import dolphinIcon from "$lib/assets/apps/dolphin.svg";
	import { Button } from "$lib/components/ui/button";
	import { Window } from "$lib/components/ui/window";
	import type { WindowProps } from "$lib/components/ui/window/window.svelte";
	import { cn } from "$lib/utils";

	let {
		icon = dolphinIcon,
		labels,
		class: className,
		...restProps
	}: Omit<WindowProps, "title" | "icon" | "children" | "contentClass"> & {
		icon?: string;
		labels?: Partial<DolphinWindowLabels>;
	} = $props();

	const text = $derived({ ...dolphinWindowLabels, ...labels, blossomos: "BlossomOS" });
</script>

{#snippet titleIcon()}
	<img src={icon} alt="" />
{/snippet}

<Window
	title="{text.home} — Dolphin"
	icon={titleIcon}
	data-slot="desktop-dolphin-window"
	class={cn("aspect-5/3", className)}
	contentClass="@container/dolphin flex flex-col p-0"
	{...restProps}
>
	<div class="flex shrink-0 pt-5">
		<div class="flex w-55 shrink-0 items-center gap-1 ps-5 pe-3 @max-xl/dolphin:w-auto">
			<Button variant="ghost" size="icon-sm" class="cursor-default" aria-label={text.back}>
				<IconArrowLeft />
			</Button>
			<Button
				variant="ghost"
				size="icon-sm"
				disabled
				class="disabled:cursor-default"
				aria-label={text.forward}
			>
				<IconArrowRight />
			</Button>
			<Button variant="ghost" size="sm" class="cursor-default gap-0.5" aria-label={text.viewMode}>
				<IconLayoutGrid />
				<IconChevronDown class="size-3" />
			</Button>
		</div>
		<div class="flex min-w-0 flex-1 items-center gap-0.5 pe-5">
			<div
				class="me-2 flex h-8 min-w-0 flex-1 items-center gap-1 rounded-md border border-border px-1.5"
			>
				<IconChevronRight class="size-4 shrink-0" />
				<span class="truncate text-xs font-semibold">{text.home}</span>
			</div>
			<Button variant="ghost" size="icon-sm" class="cursor-default" aria-label={text.search}>
				<IconSearch />
			</Button>
			<Button variant="ghost" size="icon-sm" class="cursor-default" aria-label={text.menu}>
				<IconDots />
			</Button>
		</div>
	</div>
	<div class="mt-7 flex min-h-0 flex-1 pb-4.5">
		<div class="w-55 shrink-0 overflow-hidden ps-5 pe-3 @max-xl/dolphin:hidden">
			{#each sections as section, index (section.key)}
				<p
					class={cn(
						"mb-1 px-1 text-[10px] font-semibold tracking-widest text-muted-foreground/70",
						index > 0 && "mt-3"
					)}
				>
					{text[section.key]}
				</p>
				{#each section.items as item (item.key)}
					<div
						class={cn(
							"my-1.5 flex h-7 cursor-default items-center gap-2 rounded-sm px-2 text-sm transition-colors",
							item.key === "home"
								? "bg-primary-300/15 font-semibold text-primary-300 hover:bg-primary-300/25"
								: "text-foreground/70 hover:bg-surface-high"
						)}
					>
						<item.icon class="size-4.5 shrink-0" />
						<span class="truncate">{text[item.key]}</span>
					</div>
				{/each}
			{/each}
		</div>
		<div class="min-w-0 flex-1 pe-5 @max-xl/dolphin:ps-5">
			<div class="h-full overflow-hidden rounded-md border border-border bg-surface-high">
				<div class="grid grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-y-5 px-8 pt-10.5">
					{#each files as file (file.key)}
						<div
							class="flex w-fit cursor-default flex-col items-center gap-2 justify-self-center rounded-md px-7 py-0.5 text-center transition-colors hover:bg-surface-highest"
						>
							<img src={file.icon} alt="" draggable="false" class="size-21 shrink-0" />
							<span class="line-clamp-2 w-full text-xs leading-tight">{text[file.key]}</span>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</Window>
