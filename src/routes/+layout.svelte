<script lang="ts">
	import { page } from '$app/state';
	import * as m from '$lib/paraglide/messages';
	import './layout.css';
	import { ModeWatcher } from 'mode-watcher';
	import { Navbar } from '$lib/components/navbar';
	import { Footer } from '$lib/components/footer';
	import { ScrollToTop } from '$lib/components/ui/scroll-to-top';
	import * as Tooltip from '$lib/components/ui/tooltip/index.js';

	let { children } = $props();

	const brandAssets = {
		copyIcon: m.brand_copy_icon(),
		brandGuidelines: m.brand_guidelines()
	};

	const navbarLabels = {
		products: m.products(),
		blossomOSDescription: m.blossomos_tooltip(),
		arcDescription: m.arc_header_tooltip(),
		hubDescription: m.hub_tooltip(),
		proDescription: m.pro_nav_description(),
		comingSoon: m.coming_soon(),
		resources: m.footer_resources(),
		blog: m.nav_blog(),
		community: m.community(),
		design: m.nav_design(),
		screenshots: m.screenshots_nav(),
		partner: m.nav_partner(),
		help: m.nav_help(),
		donate: m.donate_nav(),
		download: m.download_button(),
		menu: m.nav_menu(),
		account: {
			account: m.account(),
			title: m.account_title(),
			logIn: m.account_log_in(),
			services: m.account_services(),
			settings: m.account_settings(),
			logOut: m.account_log_out()
		},
		brandAssets
	};

	const footerLabels = {
		followUs: m.footer_follow_us(),
		products: m.products(),
		resources: m.footer_resources(),
		downloads: m.downloads(),
		help: m.nav_help(),
		screenshots: m.screenshots_nav(),
		design: m.nav_design(),
		community: m.community(),
		organization: m.footer_organization(),
		blog: m.nav_blog(),
		partner: m.nav_partner(),
		privacy: m.footer_link_privacy(),
		madeWith: m.footer_made_with(),
		and: m.footer_and(),
		openSource: m.open_source(),
		rights: m.footer_rights(),
		language: m.language(),
		theme: m.toggle_theme()
	};
</script>

<svelte:head>
	<link rel="icon" href="/favicon.ico" sizes="any" />
	<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<link rel="manifest" href="/manifest.webmanifest" />
	<link rel="describedby" href="/llms.txt" />
	<meta name="theme-color" content="#0c0c12" />
	<meta name="keywords" content={m.meta_keywords()} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="BlossomOS" />
	<meta property="og:url" content={page.url.href} />
	<meta property="og:image" content="https://blossom.computer/cover.png" />
	<meta property="og:image:width" content="2576" />
	<meta property="og:image:height" content="1456" />
	<meta property="og:image:type" content="image/png" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:url" content={page.url.href} />
	<meta name="twitter:image" content="https://blossom.computer/cover.png" />
	<meta name="description" content={m.home_subtitle()} />
	<meta property="og:description" content={m.home_subtitle()} />
	<meta name="twitter:description" content={m.home_subtitle()} />
</svelte:head>

<ModeWatcher />

<Navbar labels={navbarLabels} />
<Tooltip.Provider>
	<div class="flex items-center justify-between">
		<div class="mx-auto w-full max-w-7xl">
			<main class="px-4">{@render children()}</main>
		</div>
	</div>
	<Footer labels={footerLabels} />
	<ScrollToTop label={m.scroll_to_top()} />
</Tooltip.Provider>
