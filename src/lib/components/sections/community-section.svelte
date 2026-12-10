<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { Button } from '$lib/components/ui/button';
	import { PixelTrail } from '$lib/components/ui/pixel-trail';
	import CtaPanel from '$lib/components/panels/cta-panel.svelte';
	import glyphLogo from '$lib/assets/marketing/glyph-logo.svg';
	import leftPtr from '$lib/assets/cursors/left_ptr.svg';

	const cursors = [-150, -30, 20, 75, 125, 170].map((angle) => ({
		angle,
		x: Math.cos((angle * Math.PI) / 180) * 38,
		y: Math.sin((angle * Math.PI) / 180) * 38
	}));
</script>

<CtaPanel
	discord
	title={[m.community_people1(), m.community_people2()]}
	body={m.community_description()}
>
	{#snippet actions()}
		<Button href="https://discord.gg/dTqsBdxvNr" variant="primary">{m.community_join()}</Button>
		<Button href="https://dev.blossomos.org/Blossom">{m.contribute_cta()}</Button>
	{/snippet}

	{#snippet poster()}
		<PixelTrail
			pixelClass="bg-marketing-secondary"
			class="@container-size aspect-video rounded-marketing bg-marketing-primary text-sm text-marketing-secondary lg:aspect-auto lg:h-full lg:min-h-72"
		>
			<span class="absolute top-5 left-6">Blossom</span>
			<span class="absolute top-5 right-6 font-mono">Discord · Matrix · Bluesky</span>
			<img src={glyphLogo} alt="" class="absolute top-[55%] left-1/2 h-[54%] -translate-1/2" />
			{#each cursors as { angle, x, y } (angle)}
				<img
					src={leftPtr}
					alt=""
					class="absolute size-[10cqh] -translate-1/2"
					style:left="calc(50% + {x}cqh)"
					style:top="calc(55% + {y}cqh)"
					style:rotate="{angle - 64}deg"
				/>
			{/each}
		</PixelTrail>
	{/snippet}
</CtaPanel>
