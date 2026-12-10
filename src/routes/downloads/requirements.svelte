<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import Section from '$lib/components/page/section.svelte';
	import Heading from '$lib/components/typography/heading.svelte';
	import Note from '$lib/components/typography/note.svelte';

	const requirements = [
		[m.downloads_req_cpu(), m.downloads_req_cpu_value()],
		[m.downloads_req_ram(), m.downloads_req_ram_value()],
		[m.downloads_req_storage(), m.downloads_req_storage_value()],
		[m.downloads_req_display(), m.downloads_req_display_value()]
	];
</script>

<Section class="flex flex-col gap-6">
	<Heading size="sm" text={m.downloads_requirements_h2()} />
	<div class="flex flex-col gap-4">
		<dl class="grid grid-cols-[auto_1fr] gap-x-8 gap-y-2 leading-relaxed">
			{#each requirements as [label, value] (label)}
				<dt class="font-medium">{label}</dt>
				<dd class="text-muted-foreground">{value}</dd>
			{/each}
		</dl>
		<Note size="sm" class="max-w-2xl">{m.downloads_req_nvidia_note()}</Note>
	</div>
</Section>
