<script lang="ts">
	import { cn } from "$lib/utils";
	import { Button } from "$lib/components/ui/button";
	import { AppIcon } from "$lib/components/ui/app-icon";
	import { ArcAppState, type ArcAppProps } from "./arc-app-state.svelte.js";

	let {
		id,
		lang,
		label = "Open in Arc Store",
		class: className,
		children,
		...restProps
	}: ArcAppProps = $props();

	const arc = new ArcAppState(
		() => id,
		() => lang
	);

	await arc.promise;

	const name = $derived(arc.name);

	function open(event: MouseEvent) {
		event.preventDefault();
		arc.open();
	}
</script>

<Button
	href={arc.url}
	onclick={open}
	title={label}
	aria-label="{label}: {name}"
	data-slot="arc-app"
	data-variant="inline"
	variant="primary"
	size="xs"
	class={cn("text-[length:inherit]", className)}
	{...restProps}
>
	<AppIcon
		src={arc.icon}
		onerror={arc.iconError}
		class="size-[1.2em]"
	/>{#if children}{@render children()}{:else}{name}{/if}
</Button>
