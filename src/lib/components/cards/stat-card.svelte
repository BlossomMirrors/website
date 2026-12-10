<script lang="ts">
	import Card from './card.svelte';

	let {
		value,
		label,
	}: { value: string | number; label: string } = $props();
</script>

<Card class="gap-1 p-6">
	<p class="font-serif text-4xl">{value}</p>
	<p class="text-sm text-muted-foreground">{label}</p>
</Card>
