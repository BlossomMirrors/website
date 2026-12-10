<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { PixelTrail } from '$lib/components/ui/pixel-trail';
	import Lead from '$lib/components/typography/lead.svelte';
	import NumberedList from '$lib/components/cards/numbered-list.svelte';
	import glyphTrail from '$lib/assets/marketing/glyph-trail.png';

	const policies = [
		{ title: m.home_hero_pro_reset(), body: m.pro_policy_reset_body() },
		{ title: m.home_hero_pro_settings(), body: m.pro_policy_settings_body() },
		{ title: m.home_hero_pro_apps(), body: m.pro_policy_apps_body() }
	];
</script>

<section class="@container flex flex-col gap-12">
	<PixelTrail
		pixelClass="bg-marketing-secondary"
		class="flex flex-col gap-[4cqw] rounded-marketing bg-marketing-primary p-[5cqw] text-marketing-secondary"
	>
		<h2
			class="font-display text-[12cqw] leading-none font-semibold text-marketing-secondary uppercase not-italic @3xl:text-[9cqw]"
		>
			<span class="block">{m.pro_policies_h2_1()}</span>
			<span class="block ps-[0.4em]">{m.pro_policies_h2_2()}</span>
		</h2>
		<img src={glyphTrail} alt="" class="w-[22cqw] @3xl:w-[14cqw]" />
	</PixelTrail>

	<div class="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20">
		<Lead class="text-xl">{m.pro_policies_body()}</Lead>
		<NumberedList items={policies} />
	</div>
</section>
