<script lang="ts" module>
	import IconBriefcase from "@tabler/icons-svelte/icons/briefcase";
	import { IconHeart } from "@tabler/icons-svelte";
	import IconCode from "@tabler/icons-svelte/icons/code";
	import IconDeviceGamepad2 from "@tabler/icons-svelte/icons/device-gamepad-2";
	import IconLayoutGrid from "@tabler/icons-svelte/icons/layout-grid";
	import IconMovie from "@tabler/icons-svelte/icons/movie";
	import IconPalette from "@tabler/icons-svelte/icons/palette";
	import IconSettings from "@tabler/icons-svelte/icons/settings";
	import IconTool from "@tabler/icons-svelte/icons/tool";
	import IconWorld from "@tabler/icons-svelte/icons/world";

	const auth = "https://auth.blossomos.org";

	type Session = { user: { name: string; image?: string | null } } | null;

	export type StartMenuLabels = {
		user: string;
		search: string;
		settings: string;
		pin: string;
		favorites: string;
		allApplications: string;
		development: string;
		games: string;
		graphics: string;
		internet: string;
		multimedia: string;
		office: string;
		system: string;
		utilities: string;
		shutDown: string;
	};

	export const startMenuLabels: StartMenuLabels = {
		user: "User",
		search: "Search…",
		settings: "Settings",
		pin: "Pin",
		favorites: "Favorites",
		allApplications: "All Applications",
		development: "Development",
		games: "Games",
		graphics: "Graphics",
		internet: "Internet",
		multimedia: "Multimedia",
		office: "Office",
		system: "System",
		utilities: "Utilities",
		shutDown: "Shut Down",
	};

	const categories = [
		{ key: "favorites", icon: IconHeart },
		{ key: "allApplications", icon: IconLayoutGrid },
		{ key: "development", icon: IconCode },
		{ key: "games", icon: IconDeviceGamepad2 },
		{ key: "graphics", icon: IconPalette },
		{ key: "internet", icon: IconWorld },
		{ key: "multimedia", icon: IconMovie },
		{ key: "office", icon: IconBriefcase },
		{ key: "system", icon: IconSettings },
		{ key: "utilities", icon: IconTool },
	] as const;
</script>

<script lang="ts">
	import { fly } from "svelte/transition";
	import * as Avatar from "$lib/components/ui/avatar";
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import { cn, type WithElementRef } from "$lib/utils";
	import type { HTMLAttributes } from "svelte/elements";
	import IconPin from "@tabler/icons-svelte/icons/pin";
	import IconPower from "@tabler/icons-svelte/icons/power";
	import IconSearch from "@tabler/icons-svelte/icons/search";
	import IconUser from "@tabler/icons-svelte/icons/user";
	import { useDesktop } from "./context.svelte.js";

	let {
		ref = $bindable(null),
		labels,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		labels?: Partial<StartMenuLabels>;
	} = $props();

	const desktop = useDesktop();
	const text = $derived({ ...startMenuLabels, ...labels });

	let session = $state<Session>(null);

	$effect(() => {
		fetch(`${auth}/api/auth/get-session`, { credentials: "include" })
			.then((res) => (res.ok ? res.json() : null))
			.then((data: Session) => (session = data))
			.catch(() => (session = null));
	});
</script>

{#if desktop.startMenuOpen}
	<div
		bind:this={ref}
		transition:fly={{ y: 16, duration: 200 }}
		data-slot="desktop-start-menu"
		class={cn(
			"absolute bottom-16 left-2 z-20 flex max-h-[calc(100%-5rem)] w-md max-w-[calc(100%-1rem)] flex-col gap-3 overflow-hidden rounded-2xl border border-foreground/15 bg-surface-high/80 p-4 shadow-md backdrop-blur-lg backdrop-saturate-[1.7] @2xl/desktop:w-2xl",
			className
		)}
		{...restProps}
	>
		<div class="flex items-center gap-1">
			<div class="me-auto flex min-w-0 items-center gap-4">
				<Avatar.Root>
					{#if session?.user.image}
						<Avatar.Image src={session.user.image} alt="" />
					{/if}
					<Avatar.Fallback><IconUser class="size-4" /></Avatar.Fallback>
				</Avatar.Root>
				<span class="truncate text-md">{session?.user.name ?? text.user}</span>
			</div>
			<Button variant="ghost" size="icon" aria-label={text.settings}>
				<IconSettings />
			</Button>
			<Button variant="ghost" size="icon" aria-label={text.pin}>
				<IconPin />
			</Button>
		</div>
		<div class="flex h-96 min-h-0 gap-3">
			<ul class="hidden w-44 shrink-0 flex-col gap-0.5 @2xl/desktop:flex">
				{#each categories as { key, icon: Icon }, index (key)}
					<li
						class={cn(
							"flex items-center gap-2 rounded-sm px-2 py-1 text-sm transition-colors",
							index === 0
								? "bg-primary-300/15 font-semibold text-primary-300 hover:bg-primary-300/25"
								: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
						)}
					>
						<Icon class="size-4.5 shrink-0" />
						<span class="truncate">{text[key]}</span>
					</li>
				{/each}
			</ul>
			<div class="grid min-h-0 flex-1 grid-cols-4 content-start gap-0.5 overflow-y-auto">
				{@render children?.()}
			</div>
		</div>
		<div class="flex items-center gap-1">
			<div class="relative min-w-0 flex-1">
				<IconSearch
					class="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
				/>
				<Input placeholder={text.search} aria-label={text.search} class="pl-8" />
			</div>
			<Button variant="ghost" size="icon" aria-label={text.shutDown}>
				<IconPower />
			</Button>
		</div>
	</div>
{/if}
