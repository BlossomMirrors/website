<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import PageMeta from '$lib/components/page/page-meta.svelte';
	import Page from '$lib/components/page/page.svelte';
	import Hero from './hero.svelte';
	import Flow from './flow.svelte';
	import Offer from './offer.svelte';
	import Why from './why.svelte';
	import Contact from './contact.svelte';
</script>

<PageMeta title={m.nav_partner()} description={m.partner_meta()} />

<Page class="gap-28 md:gap-40">
	<Hero />
	<Flow />
	<Offer />
	<Why />
	<Contact />
</Page>
