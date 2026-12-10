<script lang="ts">
	import IconRefresh from '@tabler/icons-svelte/icons/refresh';
	import IconLockOpen from '@tabler/icons-svelte/icons/lock-open';
	import FeatureSection from '$lib/components/page/feature-section.svelte';
	import { PixelTrail } from '$lib/components/ui/pixel-trail';
	import glyphField from '$lib/assets/marketing/glyph-field.png';
	import { getLocale } from '$lib/paraglide/runtime';
	import * as m from '$lib/paraglide/messages';

	// 600 million a year is about 19 every second. The counter jumps at uneven
	// moments, every 0.4 to 3 seconds, but always shows what really has piled up
	// since the page was opened.
	const perSecond = 600_000_000 / (365.25 * 24 * 60 * 60);
	const format = new Intl.NumberFormat(getLocale());
	let thrownAway = $state(0);

	$effect(() => {
		const start = performance.now();
		let timer: ReturnType<typeof setTimeout>;
		const tick = () => {
			thrownAway = Math.floor(((performance.now() - start) / 1000) * perSecond);
			timer = setTimeout(tick, 400 + Math.random() * 2600);
		};
		timer = setTimeout(tick, 400 + Math.random() * 2600);
		return () => clearTimeout(timer);
	});

	const points = [
		{ icon: IconRefresh, title: m.partner_why_updates_title(), body: m.partner_why_updates() },
		{ icon: IconLockOpen, title: m.partner_why_eu_title(), body: m.partner_why_eu() }
	];
</script>

<!-- One big figure like the statement slide of the InnoRocket deck, the arguments beside it -->
<FeatureSection
	align="stack"
	title={`${m.partner_why_title1()} ${m.partner_why_title2()}`}
	body={m.partner_why_body()}
>
	<div class="grid gap-4 md:grid-cols-3">
		<PixelTrail
			pixelClass="bg-marketing-secondary"
			class="@container flex min-h-80 flex-col justify-end gap-4 rounded-marketing bg-marketing-primary p-6 text-marketing-secondary md:col-span-2 md:p-10"
		>
			<img src={glyphField} alt="" class="absolute top-6 right-6 w-[24cqw]" />
			<p class="font-display text-[17cqw] leading-[0.8] font-semibold whitespace-nowrap uppercase">
				{m.partner_why_pcs_stat()}
			</p>
			<p class="max-w-md text-lg">{m.partner_why_pcs()}</p>
			<p class="flex flex-wrap items-center gap-x-3 border-t border-marketing-secondary/30 pt-4">
				<span class="font-display text-4xl leading-none font-semibold tabular-nums"
					>{format.format(thrownAway)}</span
				>
				<span>{m.partner_why_counter()}</span>
			</p>
		</PixelTrail>
		<div class="grid gap-4">
			{#each points as { icon: Icon, title, body } (title)}
				<div
					class="flex flex-col gap-3 rounded-marketing border border-border bg-linear-to-b from-card to-marketing-primary/15 p-6"
				>
					<span
						class="flex size-12 items-center justify-center rounded-full border border-border bg-background"
					>
						<Icon class="size-5" />
					</span>
					<p class="font-display text-2xl leading-none font-semibold uppercase">{title}</p>
					<p class="text-muted-foreground">{body}</p>
				</div>
			{/each}
		</div>
	</div>
</FeatureSection>
