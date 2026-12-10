<script lang="ts">
	import IconSun from '@tabler/icons-svelte/icons/sun';
	import IconMoon from '@tabler/icons-svelte/icons/moon';

	import { setMode, resetMode, mode, systemPrefersMode, userPrefersMode } from 'mode-watcher';
	import { Button } from '$lib/components/ui/button';

	let { label = 'Toggle theme' }: { label?: string } = $props();

	function switchMode() {
		if (mode.current === systemPrefersMode.current) {
			setMode(systemPrefersMode.current === 'dark' ? 'light' : 'dark');
		} else {
			resetMode();
		}
	}

	function toggle() {
		if (document.startViewTransition) document.startViewTransition(switchMode);
		else switchMode();
	}

	$effect(() => {
		// In an iframe, prefers-color-scheme follows the embedding page instead of the system
		if (window.self !== window.top) return;
		if (userPrefersMode.current === systemPrefersMode.current) resetMode();
	});
</script>

<Button onclick={toggle} size="icon" class="*:[svg]:size-5">
	<IconSun
		stroke={1.25}
		class="scale-100 rotate-0 transition-transform! dark:scale-0 dark:-rotate-90"
	/>
	<IconMoon
		stroke={1.25}
		class="absolute scale-0 rotate-90 transition-transform! dark:scale-100 dark:rotate-0"
	/>
	<span class="sr-only">{label}</span>
</Button>
