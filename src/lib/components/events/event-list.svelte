<script lang="ts">
	import type { Event } from '$lib/events';
	import { cn } from '$lib/utils';
	import Card from '$lib/components/cards/card.svelte';
	import EventRow from './event-row.svelte';

	let {
		events,
		class: className
	}: { events: Event[]; class?: string } = $props();
</script>

<Card class={cn('divide-y divide-border p-0', className)}>
	{#each events as event (event.id)}
		<EventRow {event} />
	{/each}
</Card>
