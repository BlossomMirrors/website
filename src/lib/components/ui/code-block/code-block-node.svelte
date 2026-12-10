<script lang="ts">
	import type { RootContent } from 'hast';
	import CodeBlockNode from './code-block-node.svelte';

	let { node }: { node: RootContent } = $props();

	function attributes(properties: Record<string, unknown>): Record<string, unknown> {
		const { className, ...rest } = properties;
		return { ...rest, class: Array.isArray(className) ? className.join(' ') : className };
	}
</script>

{#if node.type === 'text'}{node.value}{:else if node.type === 'element'}<svelte:element
		this={node.tagName}
		{...attributes(node.properties)}
		>{#each node.children as child, i (i)}<CodeBlockNode node={child} />{/each}</svelte:element
	>{/if}
