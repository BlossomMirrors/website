<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import PageHero from '$lib/components/page/page-hero.svelte';
	import * as m from '$lib/paraglide/messages';
</script>

<PageHero title={[m.arc_page_h1_1(), m.arc_page_h1_2()]} subtitle={m.arc_page_subtitle()}>
	{#snippet actions()}
		<Button href="/" variant="primary">{m.cta_download()}</Button>
		<Button href="https://dev.blossomos.org/Blossom">{m.home_view_source()}</Button>
	{/snippet}
</PageHero>
