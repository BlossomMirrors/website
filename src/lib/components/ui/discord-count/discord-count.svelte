<script lang="ts">
	import { cn } from '$lib/utils';
	import type { HTMLAttributes } from 'svelte/elements';
	import { Badge } from '$lib/components/ui/badge';

	let {
		invite = 'dTqsBdxvNr',
		class: className,
		...restProps
	}: HTMLAttributes<HTMLSpanElement> & { invite?: string } = $props();

	let counts = $state<{ online: number; total: number }>();

	const pad = (count: number) => String(count).padStart(2, '0');

	$effect(() => {
		const controller = new AbortController();
		counts = undefined;
		fetch(`https://discord.com/api/v10/invites/${encodeURIComponent(invite)}?with_counts=true`, {
			signal: controller.signal
		})
			.then((res) => (res.ok ? res.json() : undefined))
			.then((data) => {
				if (data)
					counts = {
						online: data.approximate_presence_count,
						total: data.approximate_member_count
					};
			})
			.catch(() => {});
		return () => controller.abort();
	});
</script>

<Badge
	data-slot="discord-count"
	variant="outline"
	class={cn('font-mono text-xs font-semibold', className)}
	{...restProps}
>
	<span class="size-2 animate-pulse rounded-full bg-success motion-reduce:animate-none"></span>
	{counts ? `${pad(counts.online)}/${pad(counts.total)}` : '00/00'}
</Badge>
