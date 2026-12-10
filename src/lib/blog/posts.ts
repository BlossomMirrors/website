import type { Component } from 'svelte';
import { baseLocale, type Locale } from '$lib/paraglide/runtime';

// Every post is a folder in src/content/blog with one .svx file per language,
// e.g. src/content/blog/meet-arc/en.svx and .../de.svx. A language without its
// own file falls back to the base locale.

export type PostMeta = {
	slug: string;
	locale: string;
	title: string;
	description: string;
	date: string;
	author: string;
};

export type Post = PostMeta & { component: Component };

type Module = { default: Component; metadata: Omit<PostMeta, 'slug' | 'locale'> };

const modules = import.meta.glob<Module>('/src/content/blog/*/*.svx', { eager: true });

const all: Post[] = Object.entries(modules).map(([path, mod]) => {
	const [, slug, file] = path.match(/\/blog\/([^/]+)\/([^/]+)\.svx$/)!;
	return { ...mod.metadata, slug, locale: file, component: mod.default };
});

const slugs = [...new Set(all.map((post) => post.slug))];

/** A post in the given language, or in the base language if it isn't translated yet */
export function getPost(slug: string, locale: Locale): Post | undefined {
	return (
		all.find((post) => post.slug === slug && post.locale === locale) ??
		all.find((post) => post.slug === slug && post.locale === baseLocale)
	);
}

/** All posts in the given language, newest first */
export function getPosts(locale: Locale): Post[] {
	return slugs
		.map((slug) => getPost(slug, locale))
		.filter((post): post is Post => post !== undefined)
		.sort((a, b) => b.date.localeCompare(a.date));
}

export function hasPost(slug: string): boolean {
	return slugs.includes(slug);
}

export function formatDate(date: string, locale: Locale): string {
	return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(
		new Date(date)
	);
}
