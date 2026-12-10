<script lang="ts">
	import IconArrowLeft from '@tabler/icons-svelte/icons/arrow-left';
	import { resolve } from '$app/paths';
	import { getLocale } from '$lib/paraglide/runtime';
	import { formatDate, getPost } from '$lib/blog/posts';
	import PageMeta from '$lib/components/page/page-meta.svelte';
	import Page from '$lib/components/page/page.svelte';
	import Prose from '$lib/components/typography/prose.svelte';
	import Heading from '$lib/components/typography/heading.svelte';
	import Lead from '$lib/components/typography/lead.svelte';
	import { Button } from '$lib/components/ui/button';
	import * as m from '$lib/paraglide/messages';

	let { data } = $props();

	const locale = getLocale();
	// The load function has already made sure the post exists
	const post = $derived(getPost(data.slug, locale)!);
</script>

<PageMeta title={post.title} description={post.description} />

<Page class="gap-12 md:gap-16">
	<header class="mx-auto flex w-full max-w-3xl flex-col gap-6">
		<Button
			href={resolve('/blog')}
			variant="ghost"
			size="sm"
			class="-ms-3 self-start text-marketing-primary dark:text-link"
		>
			<IconArrowLeft />
			{m.blog_back()}
		</Button>
		<p class="font-mono text-sm text-muted-foreground">
			<time datetime={post.date}>{formatDate(post.date, locale)}</time> · {post.author}
		</p>
		<Heading level={1} size="lg" text={post.title} />
		<Lead>{post.description}</Lead>
		{#if post.locale !== locale}
			<p class="text-sm text-muted-foreground">{m.blog_untranslated()}</p>
		{/if}
	</header>
	<Prose class="w-full max-w-3xl">
		<post.component />
	</Prose>
</Page>
