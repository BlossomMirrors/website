<script lang="ts">
	import PageMeta from '$lib/components/page/page-meta.svelte';
	import ArcSection from '$lib/components/sections/arc-section.svelte';
	import CommunitySection from '$lib/components/sections/community-section.svelte';
	import Hero from './hero.svelte';
	import Design from './design.svelte';
	import Crt from './crt.svelte';
	import Gaming from './gaming.svelte';

	import Sovereignty from './sovereignty.svelte';
	import DownloadCta from '$lib/components/sections/download-cta.svelte';
	import Faq from './faq.svelte';
	import GameCopyright from './game-copyright.svelte';
	import NewsletterToast from './newsletter-toast.svelte';

	let { data } = $props();
</script>

<PageMeta title="BlossomOS" />

<div class="flex flex-col gap-28 md:gap-40">
	<Hero os={data.os} />
	<ArcSection />
	<Design />
	<Crt />
	<Sovereignty />
	<CommunitySection />
	<Gaming />
	<DownloadCta />
	<Faq />
	<GameCopyright />
</div>

<NewsletterToast />
