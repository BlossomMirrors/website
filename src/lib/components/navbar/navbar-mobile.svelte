<script lang="ts">
	import { Popover } from "bits-ui";
	import * as Item from "$lib/components/ui/item";
	import { Separator } from "$lib/components/ui/separator";
	import { Button } from "$lib/components/ui/button";
	import { Badge } from "$lib/components/ui/badge";
	import * as Collapsible from "$lib/components/ui/collapsible";
	import IconMenu2 from "@tabler/icons-svelte/icons/menu-2";
	import IconX from "@tabler/icons-svelte/icons/x";
	import IconChevronDown from "@tabler/icons-svelte/icons/chevron-down";
	import { isDropdown, isSubmenu, type NavbarEntry as Entry, type NavbarItem } from "./types";
	import type { Snippet } from "svelte";

	let {
		items,
		label = "Menu",
		actions,
		class: className,
	}: { items: NavbarItem[]; label?: string; actions?: Snippet; class?: string } = $props();

	let open = $state(false);
	let trigger = $state<HTMLElement | null>(null);
</script>

{#snippet link(entry: Entry)}
	<Item.Root size="xs">
		{#snippet child({ props })}
			<a {...props} href={entry.href} onclick={() => (open = false)}>
				{#if entry.image}
					<Item.Media>
						<img src={entry.image} alt="" class="size-4" />
					</Item.Media>
				{:else if entry.icon}
					<Item.Media variant="icon">
						<entry.icon />
					</Item.Media>
				{/if}
				<Item.Content>
					<Item.Title>{entry.label}</Item.Title>
				</Item.Content>
				{#if entry.badge}
					<Badge variant="primary">{entry.badge}</Badge>
				{/if}
			</a>
		{/snippet}
	</Item.Root>
{/snippet}

<Popover.Root bind:open>
	<Popover.Trigger>
		{#snippet child({ props })}
			<Button
				{...props}
				bind:ref={trigger}
				variant="ghost"
				size="icon"
				class={className}
				aria-label={label}
			>
				{#if open}
					<IconX />
				{:else}
					<IconMenu2 />
				{/if}
			</Button>
		{/snippet}
	</Popover.Trigger>
	<Popover.Portal>
		<Popover.Content
			customAnchor={trigger?.closest("header")}
			sideOffset={10}
			preventScroll
			aria-label={label}
			class="z-50 flex max-h-(--bits-popover-content-available-height) w-(--bits-popover-anchor-width) origin-(--bits-popover-content-transform-origin) flex-col overflow-y-auto rounded-lg bg-popover/60 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 backdrop-blur-md backdrop-opacity-100 backdrop-saturate-150 transition duration-150 ease-out outline-none *:transition-opacity *:duration-150 *:ease-out motion-reduce:transition-none motion-reduce:*:transition-none data-transitioning:bg-transparent data-transitioning:shadow-none data-transitioning:ring-0 data-transitioning:backdrop-opacity-0 data-transitioning:*:opacity-0"
		>
			<nav class="flex flex-col gap-0.5 p-2">
				{#each items as item, index (index)}
					{#if item === "separator"}
						<Separator class="my-2" />
					{:else if isDropdown(item)}
						<p class="mt-3 px-2.5 pb-1 text-xs font-medium text-muted-foreground first:mt-0">
							{item.label}
						</p>
						{#if item.featured}
							{@const { label, href, logo } = item.featured}
							{@render link({ label, href, image: logo })}
						{/if}
						{#each item.items as entry (entry.label)}
							{#if isSubmenu(entry)}
								<Collapsible.Root>
									<Collapsible.Trigger>
										{#snippet child({ props })}
											<Item.Root size="xs" class="hover:bg-muted">
												{#snippet child({ props: itemProps })}
													<button {...itemProps} {...props} class="group {itemProps.class}">
														{#if entry.icon}
															<Item.Media variant="icon">
																<entry.icon />
															</Item.Media>
														{/if}
														<Item.Content>
															<Item.Title>{entry.label}</Item.Title>
														</Item.Content>
														<IconChevronDown
															class="size-4 text-muted-foreground transition-transform duration-300 group-data-[state=open]:rotate-180"
														/>
													</button>
												{/snippet}
											</Item.Root>
										{/snippet}
									</Collapsible.Trigger>
									<Collapsible.Content class="flex flex-col gap-0.5 pl-4">
										{#each entry.items as sub (sub.label)}
											{@render link(sub)}
										{/each}
									</Collapsible.Content>
								</Collapsible.Root>
							{:else}
								{@render link(entry)}
							{/if}
						{/each}
					{:else}
						{@render link(item)}
					{/if}
				{/each}
			</nav>
			{#if actions}
				<div class="flex flex-col gap-2 border-t border-border p-2">
					{@render actions()}
				</div>
			{/if}
		</Popover.Content>
	</Popover.Portal>
</Popover.Root>
