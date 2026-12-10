<script lang="ts" module>
	import type { Component, SvelteComponent } from "svelte";
	import IconBrandYoutubeFilled from "@tabler/icons-svelte/icons/brand-youtube-filled";
	import IconBrandBlueskyFilled from "./brand-bluesky-filled.svelte";
	import IconHeartHandshakeFilled from "./heart-handshake-filled.svelte";

	export type FooterLink = { label: string; href: string };

	export type FooterColumn = { heading: string; links: FooterLink[] };

	export type FooterSocial = FooterLink & {
		icon: Component<{ class?: string }> | typeof SvelteComponent<{ class?: string }>;
	};

	export type FooterLabels = {
		followUs: string;
		products: string;
		resources: string;
		downloads: string;
		help: string;
		screenshots: string;
		design: string;
		community: string;
		organization: string;
		blog: string;
		partner: string;
		privacy: string;
		madeWith: string;
		and: string;
		openSource: string;
		rights: string;
		language: string;
		theme: string;
	};

	export const footerLabels: FooterLabels = {
		followUs: "Follow Us",
		products: "Products",
		resources: "Resources",
		downloads: "Downloads",
		help: "Help",
		screenshots: "Screenshots",
		design: "Design",
		community: "Community",
		organization: "Organization",
		blog: "Blog",
		partner: "Partner with us",
		privacy: "Privacy Policy",
		madeWith: "Made with",
		and: "and",
		openSource: "Open Source",
		rights: "Blossom Labs. All rights reserved.",
		language: "Language",
		theme: "Toggle theme",
	};

	export function blossomFooterColumns(labels: FooterLabels = footerLabels): FooterColumn[] {
		return [
			{
				heading: labels.products,
				links: [
					{ label: "BlossomOS", href: "/" },
					{ label: "Arc Software", href: "/arc" },
					{ label: "BlossomOS Pro", href: "/pro" },
					{ label: "Blossom Hub", href: "/hub" },
				],
			},
			{
				heading: labels.resources,
				links: [
					{ label: labels.downloads, href: "/downloads" },
					{ label: labels.help, href: "https://help.blossomos.org" },
					{ label: labels.screenshots, href: "/screenshots" },
					{ label: labels.design, href: "https://ui.blossom.computer" },
				],
			},
			{
				heading: labels.community,
				links: [
					{ label: "Discord", href: "https://discord.gg/dTqsBdxvNr" },
					{ label: "Matrix", href: "https://matrix.to/#/#space:blossomos.org" },
					{ label: "Git", href: "https://dev.blossomos.org/Blossom" },
					{ label: "Arc Forge", href: "https://forge.blossomos.org" },
				],
			},
			{
				heading: labels.organization,
				links: [
					{ label: labels.blog, href: "https://blossom.computer/blog" },
					{ label: labels.partner, href: "https://blossom.computer/partner" },
					{ label: labels.privacy, href: "/privacy" },
				],
			},
		];
	}

	export const blossomFooterSocials: FooterSocial[] = [
		{
			label: "YouTube",
			href: "https://www.youtube.com/@blossomlabstv",
			icon: IconBrandYoutubeFilled,
		},
		{
			label: "Bluesky",
			href: "https://bsky.app/profile/blossom.computer",
			icon: IconBrandBlueskyFilled,
		},
		{ label: "Liberapay", href: "https://liberapay.com/blossomos", icon: IconHeartHandshakeFilled },
	];
</script>

<script lang="ts">
	import { cn, type WithElementRef } from "$lib/utils";
	import blossomMark from "$lib/assets/blossom/logo-mono.svg";
	import IconHeartFilled from "@tabler/icons-svelte/icons/heart-filled";
	import { Button } from "$lib/components/ui/button";
	import type { HTMLAttributes } from "svelte/elements";
	import { LanguageSwitcher } from "$lib/components/ui/language-switcher";
	import { ModeToggle } from "$lib/components/ui/mode-toggle";

	let {
		ref = $bindable(null),
		columns,
		socials = blossomFooterSocials,
		languageSwitcher = true,
		labels,
		class: className,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLElement>> & {
		columns?: FooterColumn[];
		socials?: FooterSocial[];
		languageSwitcher?: boolean;
		labels?: Partial<FooterLabels>;
	} = $props();

	const l = $derived({ ...footerLabels, ...labels });
	const entries = $derived(columns ?? blossomFooterColumns(l));
	const count = $derived(entries.length + (socials.length ? 1 : 0));
	const year = new Date().getFullYear();
</script>

<footer
	bind:this={ref}
	data-slot="footer"
	class={cn("relative overflow-hidden border-t border-border bg-surface-low", className)}
	{...restProps}
>
	<div
		aria-hidden="true"
		class="pointer-events-none absolute -right-22 -bottom-22 size-72 animate-[spin_16s_linear_infinite] bg-text-tertiary mask-contain mask-center mask-no-repeat opacity-50 motion-reduce:animate-none md:size-96"
		style:mask-image={`url("${blossomMark}")`}
	></div>
	<div
		class="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:grid-cols-2 md:grid-cols-[repeat(var(--footer-columns),auto)] md:justify-between md:gap-y-14 md:px-8 md:py-20"
		style:--footer-columns={count}
	>
		{#if socials.length}
			<div>
				<p class="mb-4 text-sm font-semibold">{l.followUs}</p>
				<div class="-ms-2.5 flex gap-1">
					{#each socials as social (social.label)}
						<Button href={social.href} variant="ghost" size="icon" aria-label={social.label}>
							<social.icon />
						</Button>
					{/each}
				</div>
			</div>
		{/if}
		{#each entries as column (column.heading)}
			<div>
				<p class="mb-4 text-sm font-semibold">{column.heading}</p>
				<ul class="flex flex-col">
					{#each column.links as link (link.label)}
						<li>
							<Button href={link.href} variant="link" class="text-text-primary" size="sm"
								>{link.label}</Button
							>
						</li>
					{/each}
				</ul>
			</div>
		{/each}
		<div class="flex flex-col gap-2 text-sm text-muted-foreground md:col-[1/-2]">
			<span class="flex items-center gap-1.5">
				{l.madeWith}
				<IconHeartFilled class="size-3.5 text-destructive" />
				{l.and}
				<Button href="https://dev.blossomos.org/blossom/web" variant="link">{l.openSource}</Button>
			</span>
			<span>© {year} {l.rights}</span>
		</div>
		<div class="flex gap-2 self-center md:col-[-2/-1]">
			{#if languageSwitcher}
				<LanguageSwitcher label={l.language} />
			{/if}
			<ModeToggle label={l.theme} />
		</div>
	</div>
</footer>
