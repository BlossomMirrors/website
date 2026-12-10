<script lang="ts" module>
	import IconArrowLeft from "@tabler/icons-svelte/icons/arrow-left";
	import IconArrowRight from "@tabler/icons-svelte/icons/arrow-right";
	import IconBriefcase from "@tabler/icons-svelte/icons/briefcase";
	import IconCode from "@tabler/icons-svelte/icons/code";
	import IconDeviceGamepad2 from "@tabler/icons-svelte/icons/device-gamepad-2";
	import IconDownload from "@tabler/icons-svelte/icons/download";
	import IconHome from "@tabler/icons-svelte/icons/home";
	import IconMusic from "@tabler/icons-svelte/icons/music";
	import IconPalette from "@tabler/icons-svelte/icons/palette";
	import IconSearch from "@tabler/icons-svelte/icons/search";
	import IconServer from "@tabler/icons-svelte/icons/server";
	import IconSettings from "@tabler/icons-svelte/icons/settings";
	import IconUsers from "@tabler/icons-svelte/icons/users";
	import IconWorld from "@tabler/icons-svelte/icons/world";

	export const arcBanner =
		"https://cdn.blossomos.org/forgeassets/a0642e5d-1544-49cd-ac91-e1b050705750.png";

	export type ArcWindowApp = string | { id: string; icon?: string };

	export type ArcWindowLabels = {
		back: string;
		forward: string;
		home: string;
		installed: string;
		downloads: string;
		settings: string;
		office: string;
		creative: string;
		chat: string;
		gaming: string;
		browser: string;
		music: string;
		code: string;
		search: string;
		install: string;
	};

	export const arcWindowLabels: ArcWindowLabels = {
		back: "Back",
		forward: "Forward",
		home: "Home",
		installed: "Installed",
		downloads: "Downloads",
		settings: "Settings",
		office: "Office",
		creative: "Creative",
		chat: "Chat",
		gaming: "Gaming",
		browser: "Browser",
		music: "Music",
		code: "Code",
		search: "Search apps…",
		install: "Install",
	};

	const tabs = [
		{ key: "home", icon: IconHome },
		{ key: "installed", icon: IconServer },
		{ key: "downloads", icon: IconDownload },
	] as const;

	const lists = [
		{ key: "office", icon: IconBriefcase, color: "#ab4e1c" },
		{ key: "creative", icon: IconPalette, color: "#8f45c9" },
		{ key: "chat", icon: IconUsers, color: "#1a5fb4" },
		{ key: "gaming", icon: IconDeviceGamepad2, color: "#26a269" },
		{ key: "browser", icon: IconWorld, color: "#f66151" },
		{ key: "music", icon: IconMusic, color: "#ff3d3d" },
		{ key: "code", icon: IconCode, color: "#2d89f2" },
	] as const;
</script>

<script lang="ts">
	import { arcIcon } from "$lib/components/ui/arc-app/arc-app-state.svelte.js";
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import * as Tabs from "$lib/components/ui/tabs";
	import { Window } from "$lib/components/ui/window";
	import type { WindowProps } from "$lib/components/ui/window/window.svelte";
	import { cn } from "$lib/utils";
	import ArcApp from "./desktop-arc-app.svelte";

	let {
		icon = arcIcon,
		heading,
		description,
		banner = arcBanner,
		featured = [],
		apps = [],
		lang,
		labels,
		class: className,
		...restProps
	}: Omit<WindowProps, "title" | "icon" | "children" | "contentClass"> & {
		icon?: string;
		heading?: string;
		description?: string;
		banner?: string;
		featured?: ArcWindowApp[];
		apps?: ArcWindowApp[];
		lang?: string;
		labels?: Partial<ArcWindowLabels>;
	} = $props();

	const text = $derived({ ...arcWindowLabels, ...labels });
	const entry = (app: ArcWindowApp) => (typeof app === "string" ? { id: app } : app);
</script>

{#snippet titleIcon()}
	<img src={icon} alt="" />
{/snippet}

<Window
	title="Arc Store"
	icon={titleIcon}
	data-slot="desktop-arc-window"
	class={cn("aspect-auto", className)}
	contentClass="@container/arc flex flex-col p-0"
	{...restProps}
>
	<div class="relative flex shrink-0 items-center border-b border-border p-1">
		{#each [{ icon: IconArrowLeft, label: text.back }, { icon: IconArrowRight, label: text.forward }] as { icon: Icon, label } (label)}
			<Button
				variant="ghost"
				size="icon"
				disabled
				class="disabled:cursor-default"
				aria-label={label}
			>
				<Icon />
			</Button>
		{/each}
		<Tabs.Root value="home" inert class="absolute left-1/2 -translate-x-1/2 @max-xl/arc:hidden">
			<Tabs.List>
				{#each tabs as { key, icon: Icon } (key)}
					<Tabs.Trigger value={key}>
						<Icon />
						{text[key]}
					</Tabs.Trigger>
				{/each}
			</Tabs.List>
		</Tabs.Root>
		<Button variant="ghost" size="icon" class="ms-auto cursor-default" aria-label={text.settings}>
			<IconSettings />
		</Button>
	</div>
	<div class="min-h-0 flex-1 overflow-hidden">
		<div class="flex items-center gap-2 px-2 py-1">
			<div class="flex min-w-0 flex-1 gap-1 overflow-hidden">
				{#each lists as { key, icon: Icon, color } (key)}
					<Button variant="secondary" size="sm" class="cursor-default">
						<Icon {color} />
						{text[key]}
					</Button>
				{/each}
			</div>
			<div class="relative w-full max-w-sm min-w-40 shrink-2">
				<IconSearch
					class="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
				/>
				<Input placeholder={text.search} aria-label={text.search} class="pl-8" />
			</div>
		</div>
		<div
			class="relative aspect-1265/500 min-h-80 bg-cover bg-center text-sm text-neutral-25"
			style:background-image={`url("${banner}")`}
		>
			<div
				class="absolute inset-y-0 left-6 flex w-[52%] max-w-153 min-w-72 flex-col justify-end gap-1.5 pt-6"
			>
				{#if heading}
					<p class="font-heading text-2xl">{heading}</p>
				{/if}
				{#if description}
					<p class="line-clamp-2 opacity-80">{description}</p>
				{/if}
				{#if featured.length}
					<span class="mt-1 h-px w-3/4 shrink-0 bg-neutral-25/35"></span>
					<div
						class="mt-1 flex min-h-0 flex-col gap-1 overflow-hidden rounded-t-xl bg-neutral-25/18 p-1 backdrop-blur-2xl"
					>
						{#each featured.map(entry) as app (app.id)}
							<ArcApp {...app} {lang} featured installLabel={text.install} />
						{/each}
					</div>
				{/if}
			</div>
		</div>
		<div class="flex justify-center gap-1.5 py-2" aria-hidden="true">
			{#each { length: 3 }, index (index)}
				<span
					class={cn(
						"h-1.5 w-4 rounded-full",
						index === 0 ? "bg-primary-300" : "bg-surface-highest"
					)}
				></span>
			{/each}
		</div>
		{#if apps.length}
			<div class="grid gap-x-4 gap-y-1 px-4 pb-4 text-sm @2xl/arc:grid-cols-2 @4xl/arc:grid-cols-4">
				{#each apps.map(entry) as app (app.id)}
					<ArcApp {...app} {lang} installLabel={text.install} />
				{/each}
			</div>
		{/if}
	</div>
</Window>
