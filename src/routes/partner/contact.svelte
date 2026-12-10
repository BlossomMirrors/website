<script lang="ts">
	import FeatureSection from '$lib/components/page/feature-section.svelte';
	import NewsletterForm from '$lib/components/forms/newsletter-form.svelte';
	import Plate from '$lib/components/panels/plate.svelte';
	import glyphLogo from '$lib/assets/marketing/glyph-logo.svg';
	import leftPtr from '$lib/assets/cursors/left_ptr.svg';
	import * as m from '$lib/paraglide/messages';
</script>

<!-- Until the partner program opens, interested partners sign up for the newsletter -->
{#snippet signup()}
	<div class="flex w-full max-w-sm flex-col gap-2">
		<p class="text-sm font-medium text-muted-foreground">{m.newsletter_label()}</p>
		<NewsletterForm />
	</div>
{/snippet}

<FeatureSection
	align="left"
	title={[m.partner_cta_title1(), m.partner_cta_title2()]}
	body={m.partner_cta_body()}
	actions={signup}
>
	<Plate drift={false} class="sm:aspect-[4/3] lg:aspect-[4/3]">
		<!-- Two cursors meeting at the logo: you and us -->
		<div class="@container-size absolute inset-0">
			<img src={glyphLogo} alt="" class="absolute top-1/2 left-1/2 h-[42%] -translate-1/2" />
			<img
				src={leftPtr}
				alt=""
				class="absolute top-[30%] left-[24%] size-[12cqh] rotate-[-20deg]"
			/>
			<img
				src={leftPtr}
				alt=""
				class="absolute right-[22%] bottom-[26%] size-[12cqh] rotate-[160deg]"
			/>
		</div>
	</Plate>
</FeatureSection>
