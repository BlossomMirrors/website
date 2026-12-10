import Root from "./navbar.svelte";
import { AccountMenu as Account } from "$lib/components/ui/account-menu";
import { Logo as Brand } from "$lib/components/ui/logo";
import Menu from "./navbar-menu.svelte";
import Mobile from "./navbar-mobile.svelte";

export {
	isDropdown,
	isSubmenu,
	type NavbarIcon,
	type NavbarDropdown,
	type NavbarEntry,
	type NavbarFeatured,
	type NavbarItem,
	type NavbarLink,
	type NavbarSubmenu,
} from "./types";
export { blossomNavbarItems, navbarLabels, type NavbarLabels } from "./navbar.svelte";

export {
	Root,
	Account,
	Brand,
	Menu,
	Mobile,
	//
	Root as Navbar,
	Account as NavbarAccount,
	Brand as NavbarBrand,
	Menu as NavbarMenu,
	Mobile as NavbarMobile,
};
