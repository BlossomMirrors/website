<script lang="ts">
	import * as Item from "$lib/components/ui/item";
	import { Badge } from "$lib/components/ui/badge";
	import type { NavbarEntry } from "./types";

	let { entry }: { entry: Omit<NavbarEntry, "href"> } = $props();
</script>

{#if entry.image}
	<Item.Media variant="image">
		<img src={entry.image} alt="" />
	</Item.Media>
{:else if entry.icon}
	<Item.Media variant="icon" class="size-8">
		<entry.icon class="size-5" />
	</Item.Media>
{/if}
<Item.Content>
	<Item.Title>
		{entry.label}
		{#if entry.badge}
			<Badge variant="primary">{entry.badge}</Badge>
		{/if}
	</Item.Title>
	{#if entry.description}
		<Item.Description>{entry.description}</Item.Description>
	{/if}
</Item.Content>
