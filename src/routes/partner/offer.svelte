<script lang="ts">
	import IconArrowRight from '@tabler/icons-svelte/icons/arrow-right';
	import { resolve } from '$app/paths';
	import FeatureSection from '$lib/components/page/feature-section.svelte';
	import { PixelTrail } from '$lib/components/ui/pixel-trail';
	import hubBox from '$lib/assets/hub-box.png?enhanced';
	import glyphField from '$lib/assets/marketing/glyph-field.png';
	import * as m from '$lib/paraglide/messages';
</script>

{#snippet more()}
	<span class="mt-auto flex items-center gap-2 pt-4 font-semibold">
		{m.learn_more()}
		<IconArrowRight class="size-4 transition-transform group-hover:translate-x-1" />
	</span>
{/snippet}

<!-- The "Blossom auf einen Blick" slide of the deck, as a bento -->
<FeatureSection
	title={[m.partner_offer_title1(), m.partner_offer_title2()]}
	body={m.partner_offer_body()}
>
	<div class="grid gap-4 md:grid-cols-6">
		<a href={resolve('/')} class="group md:col-span-3">
			<PixelTrail
				pixelClass="bg-marketing-secondary"
				class="flex h-full min-h-64 flex-col gap-3 rounded-marketing bg-marketing-primary p-6 text-marketing-secondary"
			>
				<img src={glyphField} alt="" class="absolute top-6 right-6 w-28 max-sm:hidden" />
				<p class="font-display text-4xl leading-none font-semibold uppercase">BlossomOS</p>
				<p class="max-w-sm">{m.partner_offer_os()}</p>
				{@render more()}
			</PixelTrail>
		</a>
		<a
			href={resolve('/hub')}
			class="group relative flex min-h-64 flex-col gap-3 overflow-hidden rounded-marketing bg-neutral-950 p-6 text-white md:col-span-3"
		>
			<enhanced:img
				src={hubBox}
				alt=""
				sizes="14rem"
				class="absolute -right-6 -bottom-8 w-56 opacity-90 transition-transform group-hover:-translate-y-1 max-sm:hidden"
			/>
			<p class="font-display text-4xl leading-none font-semibold uppercase">Blossom Hub</p>
			<p class="relative max-w-xs text-neutral-300">{m.partner_offer_hub()}</p>
			{@render more()}
		</a>
		<a
			href={resolve('/switch')}
			class="group flex min-h-56 flex-col gap-3 rounded-marketing border border-border bg-linear-to-b from-card to-marketing-primary/15 p-6 md:col-span-2"
		>
			<p class="font-display text-3xl leading-none font-semibold uppercase">BlossomOS Switch</p>
			<p class="text-muted-foreground">{m.partner_offer_switch()}</p>
			{@render more()}
		</a>
		<a
			href={resolve('/pro')}
			class="group flex min-h-56 flex-col gap-3 rounded-marketing border border-border bg-linear-to-b from-card to-marketing-primary/15 p-6 md:col-span-2"
		>
			<p class="font-display text-3xl leading-none font-semibold uppercase">BlossomOS Pro</p>
			<p class="text-muted-foreground">{m.partner_offer_pro()}</p>
			{@render more()}
		</a>
		<div
			class="flex min-h-56 flex-col gap-3 rounded-marketing border border-border bg-card p-6 md:col-span-2"
		>
			<p class="font-display text-3xl leading-none font-semibold uppercase">
				{m.partner_offer_support_title()}
			</p>
			<p class="text-muted-foreground">{m.partner_offer_support()}</p>
		</div>
	</div>
</FeatureSection>
