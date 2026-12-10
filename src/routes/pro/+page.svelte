<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import PageMeta from '$lib/components/page/page-meta.svelte';
	import Page from '$lib/components/page/page.svelte';
	import Hero from './hero.svelte';
	import Policies from './policies.svelte';
	import Support from './support.svelte';
	import Complete from './complete.svelte';
	import Compare from './compare.svelte';
	import Cta from './cta.svelte';
</script>

<PageMeta title="BlossomOS Pro" description={m.pro_hero_body()} />

<Page>
	<Hero />
	<Policies />
	<Support />
	<Complete />
	<Compare />
	<Cta />
</Page>
