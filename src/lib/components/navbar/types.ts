import type { Component, SvelteComponent } from "svelte";

export type NavbarIcon = Component<{ class?: string }> | typeof SvelteComponent<{ class?: string }>;

export type NavbarEntry = {
	label: string;
	href: string;
	description?: string;
	icon?: NavbarIcon;
	image?: string;
	badge?: string;
};

export type NavbarFeatured = {
	label: string;
	href: string;
	description?: string;
	logo?: string;
	image?: string;
};

export type NavbarLink = {
	label: string;
	href: string;
	icon?: NavbarIcon;
};

export type NavbarSubmenu = {
	label: string;
	icon?: NavbarIcon;
	items: NavbarEntry[];
};

export type NavbarDropdown = {
	label: string;
	items: (NavbarEntry | NavbarSubmenu)[];
	featured?: NavbarFeatured;
	columns?: 1 | 2;
};

export type NavbarItem = NavbarLink | NavbarDropdown | "separator";

export function isDropdown(item: NavbarItem): item is NavbarDropdown {
	return typeof item === "object" && "items" in item;
}

export function isSubmenu(entry: NavbarEntry | NavbarSubmenu): entry is NavbarSubmenu {
	return "items" in entry;
}
