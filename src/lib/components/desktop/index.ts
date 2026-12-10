import App from "./desktop-app.svelte";
import ArcWindow from "./desktop-arc-window.svelte";
import Clock from "./desktop-clock.svelte";
import DolphinWindow from "./desktop-dolphin-window.svelte";
import StartMenuApp from "./desktop-start-menu-app.svelte";
import StartMenu from "./desktop-start-menu.svelte";
import Start from "./desktop-start.svelte";
import Taskbar from "./desktop-taskbar.svelte";
import Tray from "./desktop-tray.svelte";
import Root from "./desktop.svelte";

export {
	arcBanner,
	arcWindowLabels,
	type ArcWindowApp,
	type ArcWindowLabels,
} from "./desktop-arc-window.svelte";
export { dolphinWindowLabels, type DolphinWindowLabels } from "./desktop-dolphin-window.svelte";
export { startMenuLabels, type StartMenuLabels } from "./desktop-start-menu.svelte";
export { trayIcons, type TrayIcon } from "./desktop-tray.svelte";
export { useDesktop, type DesktopState } from "./context.svelte.js";

export {
	App,
	ArcWindow,
	Clock,
	DolphinWindow,
	Root,
	Start,
	StartMenu,
	StartMenuApp,
	Taskbar,
	Tray,
	//
	Root as Desktop,
	App as DesktopApp,
	ArcWindow as DesktopArcWindow,
	Clock as DesktopClock,
	DolphinWindow as DesktopDolphinWindow,
	Start as DesktopStart,
	StartMenu as DesktopStartMenu,
	StartMenuApp as DesktopStartMenuApp,
	Taskbar as DesktopTaskbar,
	Tray as DesktopTray,
};
