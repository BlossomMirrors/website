<script lang="ts" module>
	export type ImageViewerImage = {
		src: string;
		name: string;
		credit?: { name: string; url?: string };
	};

	export type ImageViewerLabels = {
		close: string;
		zoomIn: string;
		zoomOut: string;
		previous: string;
		next: string;
		credit: (name: string) => string;
	};

	export const imageViewerLabels: ImageViewerLabels = {
		close: 'Close',
		zoomIn: 'Zoom in',
		zoomOut: 'Zoom out',
		previous: 'Previous image',
		next: 'Next image',
		credit: (name) => `Captured by ${name}`
	};
</script>

<script lang="ts">
	import * as Dialog from '$lib/components/ui/dialog';
	import { Button } from '$lib/components/ui/button';
	import Panzoom, { type PanzoomEventDetail, type PanzoomObject } from '@panzoom/panzoom';
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { prefersReducedMotion } from 'svelte/motion';
	import { on } from 'svelte/events';
	import IconChevronLeft from '@tabler/icons-svelte/icons/chevron-left';
	import IconChevronRight from '@tabler/icons-svelte/icons/chevron-right';
	import IconZoomIn from '@tabler/icons-svelte/icons/zoom-in';
	import IconZoomOut from '@tabler/icons-svelte/icons/zoom-out';
	import IconX from '@tabler/icons-svelte/icons/x';

	let {
		images,
		index: activeIndex = $bindable(null),
		labels
	}: {
		images: ImageViewerImage[];
		index?: number | null;
		labels?: Partial<ImageViewerLabels>;
	} = $props();

	const minZoom = 1;
	const maxZoom = 4;

	const l = $derived({ ...imageViewerLabels, ...labels });

	let zoom = $state(minZoom);
	let panzoom: PanzoomObject | undefined;
	let direction = $state<1 | -1 | 0>(0);

	function go(step: 1 | -1) {
		if (activeIndex === null) return;
		direction = step;
		activeIndex = (activeIndex + step + images.length) % images.length;
	}

	function onkeydown(e: KeyboardEvent) {
		if (activeIndex === null) return;
		if (e.key === 'ArrowLeft') go(-1);
		else if (e.key === 'ArrowRight') go(1);
	}

	function slide(node: Element, { from }: { from: 1 | -1 }) {
		const animate = direction !== 0 && !prefersReducedMotion.current;
		return fly(node, {
			x: `${from * direction * 100}%`,
			opacity: 1,
			duration: animate ? 300 : 0,
			easing: cubicOut
		});
	}

	function zoomable(el: HTMLElement) {
		const pz = Panzoom(el, {
			minScale: minZoom,
			maxScale: maxZoom,
			contain: 'outside',
			panOnlyWhenZoomed: true,
			cursor: ''
		});
		panzoom = pz;
		zoom = minZoom;

		const offChange = on(el, 'panzoomchange', (e) => {
			zoom = (e as CustomEvent<PanzoomEventDetail>).detail.scale;
		});
		const offWheel = on(el.parentElement!, 'wheel', pz.zoomWithWheel);

		return () => {
			offChange();
			offWheel();
			pz.destroy();
		};
	}
</script>

<svelte:window {onkeydown} />

<Dialog.Root
	bind:open={
		() => activeIndex !== null,
		(open) => {
			if (!open) [activeIndex, direction] = [null, 0];
		}
	}
>
	<Dialog.Content
		class="max-w-6xl gap-0 bg-transparent p-0 shadow-none ring-0 sm:max-w-[80vw]"
		showCloseButton={false}
	>
		{#if activeIndex !== null}
			{@const credit = images[activeIndex].credit}
			<Dialog.Title class="sr-only">{images[activeIndex].name}</Dialog.Title>
			<div data-slot="image-viewer" class="relative size-full">
				<div class="grid size-full overflow-hidden">
					{#each [activeIndex] as i (i)}
						<div class="[grid-area:1/1]" in:slide={{ from: 1 }} out:slide={{ from: -1 }}>
							<div
								class={{ 'cursor-grab active:cursor-grabbing': zoom > minZoom }}
								{@attach zoomable}
							>
								<img
									src={images[i].src}
									alt={images[i].name}
									draggable="false"
									class="block h-auto max-h-[85svh] w-full object-contain select-none"
								/>
							</div>
						</div>
					{/each}
				</div>

				<Dialog.Close>
					{#snippet child({ props })}
						<Button
							{...props}
							size="icon"
							class="absolute top-3 right-3 rounded-full shadow-lg"
							aria-label={l.close}
						>
							<IconX />
						</Button>
					{/snippet}
				</Dialog.Close>

				<div class="absolute top-3 left-3 flex items-center gap-1.5">
					<Button
						size="icon"
						class="rounded-full shadow-lg"
						aria-label={l.zoomOut}
						onclick={() => panzoom?.zoomOut()}
						disabled={zoom <= minZoom}
					>
						<IconZoomOut />
					</Button>
					<Button
						size="icon"
						class="rounded-full shadow-lg"
						aria-label={l.zoomIn}
						onclick={() => panzoom?.zoomIn()}
						disabled={zoom >= maxZoom}
					>
						<IconZoomIn />
					</Button>
				</div>

				{#if credit}
					<div
						class="absolute bottom-3 left-3 rounded-full bg-background/80 px-3 py-1.5 text-xs text-foreground shadow-lg backdrop-blur"
					>
						{#if credit.url}
							<Button href={credit.url} variant="link" size="xs" class="h-auto">
								{l.credit(credit.name)}
							</Button>
						{:else}
							{l.credit(credit.name)}
						{/if}
					</div>
				{/if}

				{#if images.length > 1}
					<Button
						size="icon-lg"
						class="absolute inset-y-0 left-3 my-auto rounded-full bg-button/80 shadow-lg backdrop-blur"
						aria-label={l.previous}
						onclick={() => go(-1)}
					>
						<IconChevronLeft />
					</Button>
					<Button
						size="icon-lg"
						class="absolute inset-y-0 right-3 my-auto rounded-full bg-button/80 shadow-lg backdrop-blur"
						aria-label={l.next}
						onclick={() => go(1)}
					>
						<IconChevronRight />
					</Button>
				{/if}
			</div>
		{/if}
	</Dialog.Content>
</Dialog.Root>
