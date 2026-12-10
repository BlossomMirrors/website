<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { LiberapayIcon } from '$lib/components/icons/liberapay/index.svelte';
	import * as m from '$lib/paraglide/messages';
	import Section from '$lib/components/page/section.svelte';
</script>

<Section title={m.donate_header()} body={m.donate_body()} size="md">
	{#snippet actions()}
		<Button href="https://liberapay.com/blossomos" variant="destructive" size="lg">
			<LiberapayIcon size={16} />
			{m.donate_cta()}
		</Button>
	{/snippet}
</Section>
