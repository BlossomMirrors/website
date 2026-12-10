<script lang="ts">
	import IconArrowRight from '@tabler/icons-svelte/icons/arrow-right';
	import { resolve } from '$app/paths';
	import { getLocale } from '$lib/paraglide/runtime';
	import { formatDate, getPosts } from '$lib/blog/posts';
	import PageMeta from '$lib/components/page/page-meta.svelte';
	import Page from '$lib/components/page/page.svelte';
	import Heading from '$lib/components/typography/heading.svelte';
	import Lead from '$lib/components/typography/lead.svelte';
	import { PixelTrail } from '$lib/components/ui/pixel-trail';
	import glyphField from '$lib/assets/marketing/glyph-field.png';
	import EmptyState from '$lib/components/elements/empty-state.svelte';
	import * as m from '$lib/paraglide/messages';

	const locale = getLocale();
	const [latest, ...older] = getPosts(locale);
</script>

<PageMeta title="Blog" description={m.blog_subtitle()} />

<Page class="gap-16 md:gap-24">
	<header class="grid gap-6 md:grid-cols-12 md:items-end">
		<Heading level={1} size="display" text="Blog" class="md:col-span-7" />
		<Lead class="md:col-span-5">{m.blog_subtitle()}</Lead>
	</header>

	{#if !latest}
		<EmptyState text={m.blog_empty()} />
	{:else}
		<!-- The newest post as a blue statement panel -->
		<a href={resolve('/blog/[slug]', { slug: latest.slug })} class="group block">
			<PixelTrail
				pixelClass="bg-marketing-secondary"
				class="@container flex min-h-80 flex-col justify-between gap-10 rounded-marketing bg-marketing-primary p-6 text-marketing-secondary md:p-10"
			>
				<div class="flex justify-between gap-4 text-sm">
					<span>{m.blog_latest()}</span>
					<time datetime={latest.date} class="font-mono">{formatDate(latest.date, locale)}</time>
				</div>
				<img src={glyphField} alt="" class="absolute top-16 right-8 w-[22cqw] max-md:hidden" />
				<div class="flex max-w-3xl flex-col gap-4">
					<p class="font-display text-4xl leading-none font-semibold uppercase md:text-6xl">
						{latest.title}
					</p>
					<p class="text-lg">{latest.description}</p>
					<span class="flex items-center gap-2 font-semibold">
						{m.blog_read()}
						<IconArrowRight class="size-5 transition-transform group-hover:translate-x-1" />
					</span>
				</div>
			</PixelTrail>
		</a>
	{/if}

	{#if older.length}
		<ul class="flex flex-col">
			{#each older as post (post.slug)}
				<li class="border-t border-border last:border-b">
					<a
						href={resolve('/blog/[slug]', { slug: post.slug })}
						class="group grid gap-3 py-8 md:grid-cols-12 md:gap-6"
					>
						<time
							datetime={post.date}
							class="font-mono text-sm text-muted-foreground md:col-span-3"
						>
							{formatDate(post.date, locale)}
						</time>
						<span class="flex flex-col gap-2 md:col-span-8">
							<span
								class="font-serif text-3xl italic group-hover:text-marketing-primary dark:group-hover:text-link"
							>
								{post.title}
							</span>
							<span class="text-muted-foreground">{post.description}</span>
						</span>
						<IconArrowRight
							class="hidden size-6 self-center justify-self-end transition-transform group-hover:translate-x-1 md:col-span-1 md:block"
						/>
					</a>
				</li>
			{/each}
		</ul>
	{/if}
</Page>
