<script lang="ts" module>
	import { createHighlighterCoreSync } from 'shiki/core';
	import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
	import bash from 'shiki/langs/bash.mjs';
	import css from 'shiki/langs/css.mjs';
	import html from 'shiki/langs/html.mjs';
	import javascript from 'shiki/langs/javascript.mjs';
	import json from 'shiki/langs/json.mjs';
	import svelte from 'shiki/langs/svelte.mjs';
	import typescript from 'shiki/langs/typescript.mjs';
	import yaml from 'shiki/langs/yaml.mjs';
	import githubDark from 'shiki/themes/github-dark.mjs';
	import githubLight from 'shiki/themes/github-light.mjs';

	const highlighter = createHighlighterCoreSync({
		themes: [githubLight, githubDark],
		langs: [bash, css, html, javascript, json, svelte, typescript, yaml],
		engine: createJavaScriptRegexEngine()
	});

	function highlight(code: string, lang = 'text') {
		return highlighter.codeToHast(code, {
			lang: highlighter.getLoadedLanguages().includes(lang) ? lang : 'text',
			themes: { light: 'github-light', dark: 'github-dark' },
			defaultColor: false
		});
	}
</script>

<script lang="ts">
	import { UseClipboard } from '$lib/hooks/use-clipboard.svelte.js';
	import { Button } from '$lib/components/ui/button';
	import { cn } from '$lib/utils';
	import IconCheck from '@tabler/icons-svelte/icons/check';
	import IconCopy from '@tabler/icons-svelte/icons/copy';
	import type { HTMLAttributes } from 'svelte/elements';
	import CodeBlockNode from './code-block-node.svelte';

	let {
		code,
		lang,
		copyLabel = 'Copy code',
		class: className,
		...restProps
	}: HTMLAttributes<HTMLDivElement> & {
		code: string;
		lang?: string;
		copyLabel?: string;
	} = $props();

	const tree = $derived(highlight(code, lang));

	const clipboard = new UseClipboard();
	const copied = $derived(clipboard.status === 'success');
</script>

<div
	data-slot="code-block"
	class={cn(
		'group/code relative overflow-hidden rounded-lg border border-border bg-card text-sm [&_pre]:overflow-auto [&_pre]:p-4 [&_pre]:leading-relaxed [&_span]:text-(--shiki-light) dark:[&_span]:text-(--shiki-dark)',
		className
	)}
	{...restProps}
>
	<Button
		size="icon-sm"
		onclick={() => clipboard.copy(code)}
		aria-label={copyLabel}
		class={cn(
			'absolute top-2 right-2 z-10 size-7 opacity-0 transition-[opacity,color,background-color] group-hover/code:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100',
			copied && 'text-green-700 opacity-100 dark:text-green-400'
		)}
	>
		{#if copied}
			<IconCheck />
		{:else}
			<IconCopy />
		{/if}
	</Button>
	{#each tree.children as node, i (i)}<CodeBlockNode {node} />{/each}
</div>
