<script lang="ts">
	import ShieldCheckIcon from '@lucide/svelte/icons/shield-check';
	import * as m from '$lib/paraglide/messages';
	import * as Collapsible from '$lib/components/ui/collapsible';
	import * as Tabs from '$lib/components/ui/tabs';
	import { CopyText } from '$lib/components/ui/copy-text';
	import { CodeBlock } from '$lib/components/ui/code-block';
	import { cn } from '$lib/utils';
	import type { DesktopOS, IsoData } from './isos';

	let {
		data,
		os = 'other',
		class: className
	}: { data: IsoData; os?: DesktopOS; class?: string } = $props();

	type Tab = 'blossomos' | 'linux' | 'mac' | 'windows';
	type Platform = { id: Tab; label: string; command?: string };

	const platforms = $derived<Platform[]>([
		// Already on BlossomOS: Dolphin's Properties dialog checks the hash, no terminal needed.
		{ id: 'blossomos', label: 'BlossomOS' },
		{
			id: 'linux',
			label: 'Linux',
			command: `echo "${data.sha256}  ${data.name}" | sha256sum -c`
		},
		{
			id: 'mac',
			label: 'macOS',
			command: `echo "${data.sha256}  ${data.name}" | shasum -a 256 -c`
		},
		{
			id: 'windows',
			label: 'Windows',
			command: `(Get-FileHash .\\${data.name} -Algorithm SHA256).Hash -eq "${data.sha256}"`
		}
	]);

	const defaultTab: Record<DesktopOS, Tab> = {
		windows: 'windows',
		mac: 'mac',
		other: 'blossomos'
	};

	// svelte-ignore state_referenced_locally
	let selected = $state<Tab>(defaultTab[os]);
	const resultHint = $derived(
		selected === 'windows' ? m.downloads_verify_result_windows() : m.downloads_verify_result_unix()
	);
</script>

<Collapsible.Root class={cn('flex flex-col gap-3 text-xs', className)}>
	<Collapsible.Trigger
		class="flex cursor-pointer items-center gap-1.5 text-muted-foreground hover:text-foreground"
	>
		<ShieldCheckIcon class="size-3.5" />
		{m.downloads_verify_summary()}
	</Collapsible.Trigger>

	<Collapsible.Content>
		<div class="flex flex-col gap-3 rounded-xl border border-border p-3">
			<div class="flex flex-col items-start gap-1">
				<p class="font-medium text-foreground">SHA256</p>
				<CopyText label={m.downloads_verify_copy_hash()} copiedLabel={m.copied()} class="break-all"
					>{data.sha256}</CopyText
				>
			</div>

			<Tabs.Root bind:value={selected}>
				<Tabs.List class="max-w-full overflow-x-auto">
					{#each platforms as platform (platform.id)}
						<Tabs.Trigger value={platform.id}>{platform.label}</Tabs.Trigger>
					{/each}
				</Tabs.List>
				{#each platforms as platform (platform.id)}
					<Tabs.Content value={platform.id} class="flex flex-col gap-2">
						{#if platform.command}
							<p class="text-muted-foreground">{m.downloads_verify_intro()}</p>
							<CodeBlock
								code={platform.command}
								lang={platform.id === 'windows' ? undefined : 'bash'}
								copyLabel={m.downloads_verify_copy_command()}
							/>
							<p class="text-muted-foreground">{resultHint}</p>
						{:else}
							<ol
								class="flex list-decimal flex-col gap-1.5 pl-4 text-muted-foreground marker:text-foreground"
							>
								<li>{m.downloads_verify_step_copy()}</li>
								<li>{m.downloads_verify_step_properties()}</li>
								<li>{m.downloads_verify_step_checksums()}</li>
							</ol>
						{/if}
					</Tabs.Content>
				{/each}
			</Tabs.Root>
		</div>
	</Collapsible.Content>
</Collapsible.Root>
