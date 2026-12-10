<script lang="ts">

	let {
		label,
		color,
	}: { label: string; color: string } = $props();
</script>

<div
	class="flex min-h-20 items-center justify-center rounded-2xl p-6 md:rounded-3xl md:p-10"
	style:background-color={color}
>
	<p class="font-serif text-xl leading-snug text-white md:text-2xl">{label}</p>
</div>
