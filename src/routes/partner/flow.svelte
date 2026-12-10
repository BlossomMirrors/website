<script lang="ts">
	import IconLicense from '@tabler/icons-svelte/icons/license';
	import IconArrowsTransferUp from '@tabler/icons-svelte/icons/arrows-transfer-up';
	import IconHeartHandshake from '@tabler/icons-svelte/icons/heart-handshake';
	import FeatureSection from '$lib/components/page/feature-section.svelte';
	import { PixelTrail } from '$lib/components/ui/pixel-trail';
	import glyphTrail from '$lib/assets/marketing/glyph-trail.png';
	import * as m from '$lib/paraglide/messages';

	// The hero already draws Blossom → partner → customer; here are the three steps for the partner
	const steps = [
		{ icon: IconLicense, title: m.partner_step1_title(), body: m.partner_step1_body() },
		{ icon: IconArrowsTransferUp, title: m.partner_step2_title(), body: m.partner_step2_body() },
		{ icon: IconHeartHandshake, title: m.partner_step3_title(), body: m.partner_step3_body() }
	];
</script>

<FeatureSection
	align="stack"
	title={`${m.partner_flow_title1()} ${m.partner_flow_title2()}`}
	body={m.partner_flow_body()}
>
	<ol class="grid gap-4 md:grid-cols-3">
		{#each steps as { icon: Icon, title, body }, i (title)}
			{@const last = i === steps.length - 1}
			{#snippet content()}
				<div class="flex items-start justify-between gap-4">
					<span class="font-display text-7xl leading-none font-semibold">0{i + 1}</span>
					<Icon class="size-8" stroke={1.75} />
				</div>
				<span class="mt-auto font-display text-3xl leading-none font-semibold uppercase"
					>{title}</span
				>
				<span class={last ? '' : 'text-muted-foreground'}>{body}</span>
			{/snippet}
			<li class="flex">
				{#if last}
					<PixelTrail
						pixelClass="bg-marketing-secondary"
						class="flex min-h-80 w-full flex-col gap-4 rounded-marketing bg-marketing-primary p-6 text-marketing-secondary"
					>
						<img src={glyphTrail} alt="" class="absolute top-7 right-16 w-24 opacity-60" />
						{@render content()}
					</PixelTrail>
				{:else}
					<div
						class="flex min-h-80 w-full flex-col gap-4 rounded-marketing border border-border bg-linear-to-b from-card to-marketing-primary/15 p-6"
					>
						{@render content()}
					</div>
				{/if}
			</li>
		{/each}
	</ol>
</FeatureSection>
