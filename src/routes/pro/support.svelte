<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import Heading from '$lib/components/typography/heading.svelte';
	import Lead from '$lib/components/typography/lead.svelte';
</script>

<section class="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20">
	<Heading size="md" text={[m.pro_support_h2_1(), m.pro_support_h2_2()]} />
	<Lead class="text-xl lg:pt-2">{m.pro_support_body1()}</Lead>
</section>
