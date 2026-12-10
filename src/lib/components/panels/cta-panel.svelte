<script lang="ts">
	import type { Snippet } from 'svelte';
	import * as m from '$lib/paraglide/messages';
	import { cn } from '$lib/utils';
	import Heading, { type HeadingText } from '$lib/components/typography/heading.svelte';
	import Lead from '$lib/components/typography/lead.svelte';
	import { DiscordCount } from '$lib/components/ui/discord-count';
	import NewsletterForm from '$lib/components/forms/newsletter-form.svelte';

	let {
		title,
		body,
		discord = false,
		newsletter = false,
		class: className,
		actions,
		poster
	}: {
		title: HeadingText;
		body: string;
		discord?: boolean;
		newsletter?: boolean;
		class?: string;
		actions?: Snippet;
		poster: Snippet;
	} = $props();
</script>

<section class={cn('grid items-center gap-10 lg:grid-cols-2 lg:gap-16', className)}>
	<div class="flex max-w-2xl flex-col gap-8">
		<div class="flex flex-col gap-5">
			<Heading size="md" text={title} />
			<Lead>{body}</Lead>
			{#if discord}
				<DiscordCount />
			{/if}
		</div>
		{#if newsletter}
			<div class="flex max-w-sm flex-col gap-2">
				<p class="text-sm font-medium text-muted-foreground">{m.newsletter_label()}</p>
				<NewsletterForm />
			</div>
		{/if}
		{#if actions}
			<div class="flex flex-wrap gap-3">
				{@render actions()}
			</div>
		{/if}
	</div>
	{@render poster()}
</section>
