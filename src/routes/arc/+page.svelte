<script lang="ts">
	import PageMeta from '$lib/components/page/page-meta.svelte';
	import Page from '$lib/components/page/page.svelte';
	import * as m from '$lib/paraglide/messages';
	import Hero from './hero.svelte';
	import BeforeAfter from './before-after.svelte';
	import Sources from './sources.svelte';
	import Winapps from './winapps.svelte';
	import Organization from './organization.svelte';
	import Safety from './safety.svelte';
	import Cli from './cli.svelte';
</script>

<PageMeta title="Arc Software" description={m.arcp_hero_body()} />

<Page class="gap-28 md:gap-40">
	<Hero />
	<BeforeAfter />
	<Sources />
	<Winapps />
	<Organization />
	<Safety />
	<Cli />
</Page>
