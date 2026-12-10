<script lang="ts">
	import { onMount } from 'svelte';
	import IconArrowUp from '@tabler/icons-svelte/icons/arrow-up';
	import { Button } from '$lib/components/ui/button';

	let { label = 'Scroll to top' }: { label?: string } = $props();

	let visible = $state(false);

	onMount(() => {
		const onScroll = () => {
			visible = window.scrollY > 300;
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});

	function scrollToTop() {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}
</script>

{#if visible}
	<Button
		onclick={scrollToTop}
		size="icon"
		class="fixed right-6 bottom-6 z-50 rounded-full"
		aria-label={label}
	>
		<IconArrowUp stroke={1.25} />
	</Button>
{/if}
