<script lang="ts">
	import { NavigationMenu as NavigationMenuPrimitive, Portal } from "bits-ui";
	import { cn } from "$lib/utils";
	import * as NavigationMenu from "$lib/components/ui/navigation-menu";
	import * as Item from "$lib/components/ui/item";
	import { Button } from "$lib/components/ui/button";
	import { Separator } from "$lib/components/ui/separator";
	import IconChevronDown from "@tabler/icons-svelte/icons/chevron-down";
	import IconChevronRight from "@tabler/icons-svelte/icons/chevron-right";
	import NavbarEntry from "./navbar-entry.svelte";
	import {
		isDropdown,
		isSubmenu,
		type NavbarDropdown,
		type NavbarEntry as Entry,
		type NavbarItem,
		type NavbarLink,
	} from "./types";

	let { items, class: className }: { items: NavbarItem[]; class?: string } = $props();

	let root = $state<HTMLElement | null>(null);
	let value = $state("");
	let position = $state({ left: 0, top: 0 });

	$effect(() => {
		const menu = root;
		if (!value || !menu) return;
		const place = () => {
			const trigger = menu.querySelector<HTMLElement>(
				'[data-navigation-menu-trigger][data-state="open"]'
			);
			if (!trigger) return;
			const rect = trigger.getBoundingClientRect();
			position = { left: rect.left, top: rect.bottom };
		};
		place();
		window.addEventListener("resize", place);
		window.addEventListener("scroll", place, { passive: true });
		return () => {
			window.removeEventListener("resize", place);
			window.removeEventListener("scroll", place);
		};
	});
</script>

{#snippet link(entry: Entry)}
	<li>
		<NavigationMenu.Link href={entry.href}>
			{#snippet child({ props })}
				<Button {...props} variant="ghost" class="h-auto w-full rounded-sm p-0 whitespace-normal">
					<Item.Root size="sm">
						<NavbarEntry {entry} />
					</Item.Root>
				</Button>
			{/snippet}
		</NavigationMenu.Link>
	</li>
{/snippet}

{#snippet entries(item: NavbarDropdown)}
	{#if item.featured}
		{@const featured = item.featured}
		<li style:grid-row="span {item.items.length}">
			<NavigationMenu.Link href={featured.href}>
				{#snippet child({ props })}
					<Button
						{...props}
						variant="ghost"
						class={cn(
							"relative size-full flex-col items-start justify-end gap-1 overflow-hidden rounded-sm p-4 text-start whitespace-normal",
							!featured.image && "bg-linear-to-b from-muted/50 to-muted"
						)}
					>
						{#if featured.image}
							<img src={featured.image} alt="" class="absolute inset-0 size-full object-cover" />
							<span
								class="absolute inset-0 bg-linear-to-t from-primary-950/80 via-primary-950/35 to-transparent"
							></span>
						{/if}
						{#if featured.logo}
							<img src={featured.logo} alt="" class="relative mb-1 size-10" />
						{/if}
						<span class={cn("relative font-heading text-lg", featured.image && "text-neutral-25")}
							>{featured.label}</span
						>
						{#if featured.description}
							<span
								class={cn(
									"relative line-clamp-3",
									featured.image ? "text-neutral-25/80" : "text-muted-foreground"
								)}>{featured.description}</span
							>
						{/if}
					</Button>
				{/snippet}
			</NavigationMenu.Link>
		</li>
	{/if}
	{#each item.items as entry (entry.label)}
		{#if isSubmenu(entry)}
			<NavigationMenuPrimitive.Item>
				<NavigationMenuPrimitive.Trigger>
					{#snippet child({ props })}
						<Button
							{...props}
							variant="ghost"
							class="h-auto w-full rounded-sm p-0 whitespace-normal data-[state=open]:bg-muted"
						>
							<Item.Root size="sm">
								<NavbarEntry {entry} />
								<Item.Actions>
									<IconChevronRight class="text-muted-foreground" />
								</Item.Actions>
							</Item.Root>
						</Button>
					{/snippet}
				</NavigationMenuPrimitive.Trigger>
				<NavigationMenuPrimitive.Content>
					<ul class="grid w-56 gap-1">
						{#each entry.items as sub (sub.label)}
							{@render link(sub)}
						{/each}
					</ul>
				</NavigationMenuPrimitive.Content>
			</NavigationMenuPrimitive.Item>
		{:else}
			{@render link(entry)}
		{/if}
	{/each}
{/snippet}

{#snippet entry(props: Record<string, unknown>, item: NavbarLink | NavbarDropdown)}
	<Button {...props} variant="ghost" size="sm" class="group">
		{#if !isDropdown(item) && item.icon}
			<item.icon />
		{/if}
		{item.label}
		{#if isDropdown(item)}
			<IconChevronDown class="transition-transform duration-300 group-data-open:rotate-180" />
		{/if}
	</Button>
{/snippet}

<NavigationMenu.Root
	bind:ref={root}
	{value}
	onValueChange={(next) => (value = next)}
	viewport={false}
	class={className}
>
	<NavigationMenu.List class="gap-0">
		{#each items as item, index (index)}
			{#if item === "separator"}
				<li role="none" class="flex items-center px-1.5">
					<Separator orientation="vertical" class="data-vertical:h-5 data-vertical:self-center" />
				</li>
			{:else}
				<NavigationMenu.Item>
					{#if isDropdown(item)}
						<NavigationMenu.Trigger>
							{#snippet child({ props })}
								{@render entry(props, item)}
							{/snippet}
						</NavigationMenu.Trigger>
						{@const list = cn(
							"grid gap-1",
							item.featured
								? "w-144 grid-cols-[15rem_1fr] gap-x-2"
								: item.columns === 2
									? "w-136 grid-cols-2"
									: "w-80"
						)}
						<NavigationMenu.Content>
							{#if item.items.some(isSubmenu)}
								<NavigationMenuPrimitive.Sub orientation="vertical" class="flex">
									<NavigationMenuPrimitive.List class={list}>
										{@render entries(item)}
									</NavigationMenuPrimitive.List>
									<NavigationMenuPrimitive.Viewport
										forceMount
										class="ml-1 border-l border-border pl-1 empty:hidden"
									/>
								</NavigationMenuPrimitive.Sub>
							{:else}
								<ul class={list}>
									{@render entries(item)}
								</ul>
							{/if}
						</NavigationMenu.Content>
					{:else}
						<NavigationMenu.Link href={item.href}>
							{#snippet child({ props })}
								{@render entry(props, item)}
							{/snippet}
						</NavigationMenu.Link>
					{/if}
				</NavigationMenu.Item>
			{/if}
		{/each}
	</NavigationMenu.List>
	<Portal>
		<div
			data-viewport="false"
			class="group/navigation-menu fixed z-50"
			style:left="{position.left}px"
			style:top="{position.top}px"
		>
			<NavigationMenuPrimitive.Viewport forceMount />
		</div>
	</Portal>
</NavigationMenu.Root>
