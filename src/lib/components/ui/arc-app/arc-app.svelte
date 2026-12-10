<script lang="ts">
	import Card from "./arc-app-card.svelte";
	import Row from "./arc-app-row.svelte";
	import Inline from "./arc-app-inline.svelte";
	import type { ArcAppProps, ArcAppVariant } from "./arc-app-state.svelte.js";

	let {
		variant = "card",
		proprietaryLabel,
		...restProps
	}: ArcAppProps & { variant?: ArcAppVariant; proprietaryLabel?: string } = $props();
</script>

{#if variant === "inline"}
	<Inline {...restProps} />
{:else if variant === "row"}
	<Row {...restProps} />
{:else}
	<Card {proprietaryLabel} {...restProps} />
{/if}
