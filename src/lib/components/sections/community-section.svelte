<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { Button } from '$lib/components/ui/button';
	import { DiscordCount } from '$lib/components/ui/discord-count';
	import FeatureSection from '$lib/components/page/feature-section.svelte';
	import Plate from '$lib/components/panels/plate.svelte';
	import glyphLogo from '$lib/assets/marketing/glyph-logo.svg';
	import leftPtr from '$lib/assets/cursors/left_ptr.svg';

	let { class: className }: { class?: string } = $props();

	const cursors = [-150, -30, 20, 75, 125, 170].map((angle) => ({
		angle,
		x: Math.cos((angle * Math.PI) / 180) * 38,
		y: Math.sin((angle * Math.PI) / 180) * 38
	}));
</script>

{#snippet discordCount()}
	<DiscordCount />
{/snippet}

{#snippet actions()}
	<Button href="https://discord.gg/dTqsBdxvNr" variant="primary">{m.community_join()}</Button>
	<Button href="https://dev.blossomos.org/Blossom">{m.contribute_cta()}</Button>
{/snippet}

<FeatureSection
	title={[m.community_people1(), m.community_people2()]}
	body={m.community_description()}
	extra={discordCount}
	{actions}
	class={className}
>
	<Plate label="Blossom" tag="Discord · Matrix · Bluesky">
		<!-- Cursors from everywhere gathering around the logo -->
		<div class="@container-size absolute inset-0">
			<img src={glyphLogo} alt="" class="absolute top-1/2 left-1/2 h-[46%] -translate-1/2" />
			{#each cursors as { angle, x, y } (angle)}
				<img
					src={leftPtr}
					alt=""
					class="absolute size-[9cqh] -translate-1/2"
					style:left="calc(50% + {x * 0.85}cqh)"
					style:top="calc(50% + {y * 0.85}cqh)"
					style:rotate="{angle - 64}deg"
				/>
			{/each}
		</div>
	</Plate>
</FeatureSection>
