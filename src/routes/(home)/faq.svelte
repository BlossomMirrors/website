<script lang="ts">
	import * as Accordion from '$lib/components/ui/accordion';
	import Heading from '$lib/components/typography/heading.svelte';
	import * as m from '$lib/paraglide/messages';

	const items = [
		{ q: m.faq_q9(), a: m.faq_a9() },
		{ q: m.faq_q1(), a: m.faq_a1() },
		{ q: m.faq_q2(), a: m.faq_a2() },
		{ q: m.faq_q3(), a: m.faq_a3() },
		{ q: m.faq_q4(), a: m.faq_a4() },
		{ q: m.faq_q5(), a: m.faq_a5() },
		{ q: m.faq_q6(), a: m.faq_a6() },
		{ q: m.faq_q7(), a: m.faq_a7() },
		{ q: m.faq_q8(), a: m.faq_a8() }
	];
</script>

<!-- Same 7/5 grid as the feature sections, flipped: the title holds the narrow column -->
<section class="grid gap-10 md:grid-cols-12 md:gap-10">
	<div class="md:col-span-4">
		<Heading text={m.faq_title()} class="md:sticky md:top-28" />
	</div>
	<Accordion.Root type="single" class="gap-2 md:col-span-8">
		{#each items as item, i (i)}
			<Accordion.Item value="faq-{i}" class="rounded-lg bg-surface-high not-last:border-b-0">
				<Accordion.Trigger
					class="px-5 py-5 text-lg hover:bg-surface-highest hover:no-underline aria-expanded:rounded-b-none **:data-[slot=accordion-trigger-icon]:mt-1 **:data-[slot=accordion-trigger-icon]:size-5"
				>
					{item.q}
				</Accordion.Trigger>
				<Accordion.Content class="px-5 pt-4 pb-5 text-base leading-relaxed md:text-lg">
					{#each item.a.split('\n') as paragraph, j (j)}
						<p>{paragraph}</p>
					{/each}
				</Accordion.Content>
			</Accordion.Item>
		{/each}
	</Accordion.Root>
</section>
