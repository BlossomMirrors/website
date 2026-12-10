<script lang="ts" module>
	import blossomLogo from "$lib/assets/blossom/logo.svg";
	import wallpaper from "$lib/assets/blossom/wallpaper.webp";
	import arcLogo from "$lib/assets/arc-app/arc.svg";
	import IconBuilding from "@tabler/icons-svelte/icons/building";
	import IconGitBranch from "@tabler/icons-svelte/icons/git-branch";
	import IconBrandDiscord from "@tabler/icons-svelte/icons/brand-discord";
	import IconBrandMatrix from "@tabler/icons-svelte/icons/brand-matrix";
	import IconBrandBluesky from "@tabler/icons-svelte/icons/brand-bluesky";
	import IconHelpCircle from "@tabler/icons-svelte/icons/help-circle";
	import IconUsersGroup from "@tabler/icons-svelte/icons/users-group";
	import IconRosetteDiscountCheck from "@tabler/icons-svelte/icons/rosette-discount-check";
	import IconPalette from "@tabler/icons-svelte/icons/palette";
	import IconHammer from "@tabler/icons-svelte/icons/hammer";
	import IconScreenshot from "@tabler/icons-svelte/icons/screenshot";
	import { accountMenuLabels, type AccountMenuLabels } from "$lib/components/ui/account-menu";
	import {
		brandAssetsMenuLabels,
		type BrandAssetsMenuLabels,
	} from "$lib/components/ui/brand-assets-menu";
	import type { NavbarItem } from "./types";

	export type NavbarLabels = {
		products: string;
		blossomOSDescription: string;
		arcDescription: string;
		hubDescription: string;
		proDescription: string;
		comingSoon: string;
		resources: string;
		blog: string;
		community: string;
		design: string;
		screenshots: string;
		partner: string;
		help: string;
		donate: string;
		download: string;
		menu: string;
		account: Partial<AccountMenuLabels>;
		brandAssets: Partial<BrandAssetsMenuLabels>;
	};

	export const navbarLabels: NavbarLabels = {
		products: "Products",
		blossomOSDescription: "A free, open desktop OS that genuinely works for anyone.",
		arcDescription: "Making your apps work with one click.",
		hubDescription: "All company resources in one place.",
		proDescription: "Policies for single computers: reset on restart, lock settings and apps.",
		comingSoon: "Coming soon",
		resources: "Resources",
		blog: "Blog",
		community: "Community",
		design: "Design",
		screenshots: "Screenshots",
		partner: "Partner with us",
		help: "Help",
		donate: "Donate",
		download: "Download",
		menu: "Menu",
		account: accountMenuLabels,
		brandAssets: brandAssetsMenuLabels,
	};

	export function blossomNavbarItems(labels: NavbarLabels = navbarLabels): NavbarItem[] {
		return [
			{
				label: labels.products,
				featured: {
					label: "BlossomOS",
					href: "/",
					description: labels.blossomOSDescription,
					logo: blossomLogo,
					image: wallpaper,
				},
				items: [
					{
						label: "Arc Software",
						href: "/arc",
						description: labels.arcDescription,
						image: arcLogo,
					},
					{
						label: "Blossom Hub",
						href: "/hub",
						description: labels.hubDescription,
						icon: IconBuilding,
						badge: labels.comingSoon,
					},
					{
						label: "BlossomOS Pro",
						href: "/pro",
						description: labels.proDescription,
						icon: IconRosetteDiscountCheck,
						badge: labels.comingSoon,
					},
				],
			},
			{
				label: labels.resources,
				items: [
					{ label: labels.design, href: "https://ui.blossom.computer", icon: IconPalette },
					{ label: "Git", href: "https://dev.blossomos.org/Blossom", icon: IconGitBranch },
					{ label: "Arc Forge", href: "https://forge.blossomos.org", icon: IconHammer },
					{
						label: labels.screenshots,
						href: "/screenshots",
						icon: IconScreenshot,
					},
					{
						label: labels.community,
						icon: IconUsersGroup,
						items: [
							{ label: "Discord", href: "https://discord.gg/dTqsBdxvNr", icon: IconBrandDiscord },
							{
								label: "Matrix",
								href: "https://matrix.to/#/#space:blossomos.org",
								icon: IconBrandMatrix,
							},
							{
								label: "Bluesky",
								href: "https://bsky.app/profile/blossom.computer",
								icon: IconBrandBluesky,
							},
						],
					},
				],
			},
			{ label: labels.blog, href: "https://blossom.computer/blog" },
			{ label: labels.partner, href: "https://blossom.computer/partner" },
			"separator",
			{ label: labels.help, href: "https://help.blossomos.org", icon: IconHelpCircle },
		];
	}
</script>

<script lang="ts">
	import { cn, type WithElementRef } from "$lib/utils";
	import { Button } from "$lib/components/ui/button";
	import { Separator } from "$lib/components/ui/separator";
	import IconHeartHandshake from "@tabler/icons-svelte/icons/heart-handshake";
	import IconHeartFilled from "@tabler/icons-svelte/icons/heart-filled";
	import IconDownload from "@tabler/icons-svelte/icons/download";
	import { AccountMenu } from "$lib/components/ui/account-menu";
	import { Logo } from "$lib/components/ui/logo";
	import NavbarMenu from "./navbar-menu.svelte";
	import NavbarMobile from "./navbar-mobile.svelte";
	import type { HTMLAttributes } from "svelte/elements";
	import type { Snippet } from "svelte";

	let {
		ref = $bindable(null),
		items,
		sticky = true,
		brand,
		actions,
		mobileActions,
		labels,
		class: className,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLElement>> & {
		items?: NavbarItem[];
		sticky?: boolean;
		brand?: Snippet;
		actions?: Snippet;
		mobileActions?: Snippet;
		labels?: Partial<NavbarLabels>;
	} = $props();

	const l = $derived({ ...navbarLabels, ...labels });
	const entries = $derived(items ?? blossomNavbarItems(l));

	let scrollY = $state(0);
	let hidden = $state(false);
	let lastScroll = 0;

	function onscroll() {
		hidden = window.scrollY > lastScroll && window.scrollY > 60;
		lastScroll = window.scrollY;
	}

	const donate =
		"font-semibold text-red-300 not-disabled:hover:bg-red-300/10 *:data-[slot=button-ripple]:bg-red-300";
</script>

{#snippet blossomBrand()}
	<Logo href="/" labels={l.brandAssets} />
{/snippet}

{#snippet donateIcon()}
	<span class="relative size-5 shrink-0">
		<IconHeartFilled class="absolute inset-0 size-5 opacity-25" />
		<IconHeartHandshake class="absolute inset-0 size-5" stroke={1.75} />
	</span>
{/snippet}

{#snippet blossomActions()}
	<Button
		href="https://liberapay.com/blossomos"
		variant="ghost"
		class={cn(donate, "max-sm:hidden")}
	>
		{@render donateIcon()}{l.donate}
	</Button>
	<Separator
		orientation="vertical"
		class="max-sm:hidden data-vertical:h-5 data-vertical:self-center"
	/>
	<AccountMenu labels={l.account} />
	<Button href="/downloads" variant="primary" class="max-sm:hidden">
		<IconDownload />{l.download}
	</Button>
{/snippet}

{#snippet blossomMobileActions()}
	<Button href="/downloads" variant="primary" class="w-full">
		<IconDownload />{l.download}
	</Button>
	<Button href="https://liberapay.com/blossomos" variant="ghost" class={cn(donate, "w-full")}>
		{@render donateIcon()}{l.donate}
	</Button>
{/snippet}

<svelte:window bind:scrollY {onscroll} />

<div
	data-slot="navbar"
	data-hidden={sticky && hidden}
	data-floating={sticky && scrollY > 0}
	class={cn(
		"group/navbar pointer-events-none relative z-50 px-4 py-2.5 transition-[translate] duration-300 ease-out-quint",
		sticky && "sticky top-0 max-md:data-[hidden=true]:-translate-y-full"
	)}
>
	<header
		bind:this={ref}
		class={cn(
			"pointer-events-auto mx-auto flex max-w-[calc(var(--container-7xl)-2rem)] items-center gap-1 rounded-lg border border-transparent p-1.5 transition-[background-color,border-color,box-shadow] duration-300 ease-out-quint group-data-[floating=true]/navbar:border-border group-data-[floating=true]/navbar:bg-card group-data-[floating=true]/navbar:shadow-md md:px-4",
			className
		)}
		{...restProps}
	>
		{@render (brand ?? blossomBrand)()}
		<NavbarMenu items={entries} class="max-md:hidden" />
		<div class="ml-auto flex shrink-0 items-center gap-2">
			{@render (actions ?? blossomActions)()}
			<NavbarMobile
				items={entries}
				label={l.menu}
				actions={mobileActions ?? blossomMobileActions}
				class="md:hidden"
			/>
		</div>
	</header>
</div>
