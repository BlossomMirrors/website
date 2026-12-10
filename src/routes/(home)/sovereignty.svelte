<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import RefreshCwIcon from '@lucide/svelte/icons/refresh-cw';
	import LockOpenIcon from '@lucide/svelte/icons/lock-open';
	import glyphField from '$lib/assets/marketing/glyph-field.png';
	import FeatureCard from '$lib/components/cards/feature-card.svelte';
	import FeatureSection from '$lib/components/page/feature-section.svelte';
	import { PixelTrail } from '$lib/components/ui/pixel-trail';
</script>

<FeatureSection
	title={[m.sovereignty_header1(), m.sovereignty_header2()]}
	body={m.sovereignty_body()}
>
	<div class="grid gap-4 lg:grid-cols-3">
		<PixelTrail
			pixelClass="bg-marketing-secondary"
			class="@container flex flex-col justify-between gap-8 rounded-marketing bg-marketing-primary p-6 text-marketing-secondary lg:col-span-2 lg:row-span-2"
		>
			<div class="flex justify-between gap-4 text-sm">
				<span>BlossomOS</span>
				<span class="font-mono">{m.sovereignty_recovery_label()}</span>
			</div>
			<p class="font-display text-[15cqw] leading-none font-semibold uppercase">
				{m.sovereignty_recovery_title()}
			</p>
			<div class="flex flex-col gap-6 @xl:flex-row @xl:items-end @xl:justify-between">
				<img src={glyphField} alt="" class="w-[50cqw] @xl:w-[30cqw]" />
				<p class="max-w-sm leading-relaxed">{m.sovereignty_recovery_body()}</p>
			</div>
		</PixelTrail>
		<FeatureCard
			icon={RefreshCwIcon}
			title={m.sovereignty_updates_title()}
			body={m.sovereignty_updates_body()}
			size="sm"
		/>
		<FeatureCard
			icon={LockOpenIcon}
			title={m.sovereignty_unlocked_title()}
			body={m.sovereignty_unlocked_body()}
			size="sm"
		/>
	</div>
</FeatureSection>
