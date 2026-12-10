import type { ArcWindowApp } from './desktop-arc-window.svelte';
import affinity from '$lib/assets/apps/affinity.webp';

// Shared by the desktop mock and the Arc section so both show the same store
export const featuredApps: ArcWindowApp[] = [
	'com.blackmagic.Resolve',
	{ id: 'lutris:affinity-studio', icon: affinity },
	'com.authormore.penpotdesktop',
	'io.github.CyberTimon.RapidRAW',
	'fm.reaper.Reaper'
];

export const storeApps: ArcWindowApp[] = [
	'org.mozilla.firefox',
	'com.google.Chrome',
	'org.videolan.VLC',
	'org.telegram.desktop',
	'org.kde.krita',
	'org.inkscape.Inkscape',
	'org.signal.Signal',
	'com.dropbox.Client'
];
