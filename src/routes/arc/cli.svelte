<script lang="ts">
	import FeatureSection from '$lib/components/page/feature-section.svelte';
	import * as m from '$lib/paraglide/messages';

	// Commands of arcli, the command line client in the Arc repository
	const session = [
		{ cmd: 'arc search gimp' },
		{ out: 'org.gimp.GIMP        GNU Image Manipulation Program   flatpak' },
		{ cmd: 'arc install org.gimp.GIMP' },
		{ out: '✓ Installed GNU Image Manipulation Program' },
		{ cmd: 'arc update' },
		{ out: '✓ Everything is up to date' }
	];
</script>

<FeatureSection
	align="right"
	title={[m.arcp_cli_title1(), m.arcp_cli_title2()]}
	body={m.arcp_cli_body()}
>
	<div
		class="flex min-h-72 flex-col gap-2 overflow-hidden rounded-marketing bg-neutral-950 p-5 font-mono text-sm text-neutral-300 sm:aspect-[4/3] sm:p-6"
	>
		{#each session as line, i (i)}
			{#if line.cmd}
				<p>
					<span class="text-marketing-secondary/60">$</span>
					<span class="text-white">{line.cmd}</span>
				</p>
			{:else}
				<p class="mb-3 text-neutral-400">{line.out}</p>
			{/if}
		{/each}
		<span class="animate-pulse text-neutral-500">_</span>
	</div>
</FeatureSection>
