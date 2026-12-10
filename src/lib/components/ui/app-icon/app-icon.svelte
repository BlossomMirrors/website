<script lang="ts" module>
	import { SvelteMap } from "svelte/reactivity";

	type Bounds = {
		x: number;
		y: number;
		width: number;
		height: number;
		ratio: number;
		square: boolean;
	};

	const bounds = new SvelteMap<string, Bounds | null>();
	const requested: Record<string, boolean> = {};

	function measure(src: string) {
		if (requested[src]) return;
		requested[src] = true;
		const image = new Image();
		image.crossOrigin = "anonymous";
		image.onload = () => bounds.set(src, crop(image));
		image.onerror = () => bounds.set(src, null);
		image.src = src;
	}

	function crop(image: HTMLImageElement): Bounds | null {
		const ratio = image.naturalWidth / image.naturalHeight || 1;
		const width = Math.round(ratio >= 1 ? 128 : 128 * ratio);
		const height = Math.round(ratio >= 1 ? 128 / ratio : 128);
		const context = Object.assign(document.createElement("canvas"), { width, height }).getContext(
			"2d",
			{ willReadFrequently: true }
		);
		if (!context) return null;
		context.drawImage(image, 0, 0, width, height);
		let data: Uint8ClampedArray;
		try {
			data = context.getImageData(0, 0, width, height).data;
		} catch {
			return null;
		}
		let left = width;
		let top = height;
		let right = -1;
		let bottom = -1;
		for (let y = 0; y < height; y++) {
			for (let x = 0; x < width; x++) {
				if (data[(y * width + x) * 4 + 3] <= 8) continue;
				left = Math.min(left, x);
				right = Math.max(right, x);
				top = Math.min(top, y);
				bottom = Math.max(bottom, y);
			}
		}
		if (right < 0) return null;
		const opaque = (x: number, y: number) => data[(y * width + x) * 4 + 3] > 128;
		return {
			x: left / width,
			y: top / height,
			width: (right + 1 - left) / width,
			height: (bottom + 1 - top) / height,
			ratio,
			square:
				opaque(left + 2, top + 2) &&
				opaque(right - 2, top + 2) &&
				opaque(left + 2, bottom - 2) &&
				opaque(right - 2, bottom - 2),
		};
	}
</script>

<script lang="ts">
	import { Badge } from "$lib/components/ui/badge";
	import { cn, type WithElementRef } from "$lib/utils";
	import type { HTMLAttributes, HTMLImgAttributes } from "svelte/elements";

	let {
		ref = $bindable(null),
		src,
		alt = "",
		onerror,
		badge,
		badgeSide = "top",
		class: className,
		...restProps
	}: WithElementRef<Omit<HTMLAttributes<HTMLSpanElement>, "children" | "onerror">> & {
		src: string;
		alt?: string;
		onerror?: HTMLImgAttributes["onerror"];
		badge?: string | number;
		badgeSide?: "top" | "bottom";
	} = $props();

	let badgeWidth = $state(12);
	const box = $derived(bounds.get(src));

	const frame = $derived.by(() => {
		if (!box) return undefined;
		const contentWidth = box.width * box.ratio;
		const size = Math.max(contentWidth, box.height);
		const percent = (value: number) => `${(value / size) * 100}%`;
		return {
			width: percent(box.ratio),
			height: percent(1),
			left: percent((size - contentWidth) / 2 - box.x * box.ratio),
			top: percent((size - box.height) / 2 - box.y),
		};
	});

	$effect(() => measure(src));

	const cutout = $derived.by(() => {
		if (badge === undefined) return undefined;
		const y = badgeSide === "top" ? "8px" : "calc(100% - 4px)";
		const hole = (x: string) => `radial-gradient(circle at ${x} ${y}, transparent 8px, #000 8.5px)`;
		return `${hole("calc(100% - 6px)")}, ${hole(`calc(100% - ${badgeWidth - 6}px)`)}`;
	});
</script>

<span
	bind:this={ref}
	data-slot="app-icon"
	class={cn("inline-flex size-8 shrink-0 items-center justify-center", className)}
	{...restProps}
>
	<span class="relative size-5/6">
		<span
			class={cn("absolute inset-0 mask-intersect", box?.square && "overflow-hidden rounded-[20%]")}
			style:mask-image={cutout}
		>
			<img
				{src}
				{alt}
				{onerror}
				draggable="false"
				class={frame ? "absolute max-w-none" : "size-full object-contain"}
				style:width={frame?.width}
				style:height={frame?.height}
				style:left={frame?.left}
				style:top={frame?.top}
			/>
		</span>
		{#if badge !== undefined}
			<span
				bind:offsetWidth={badgeWidth}
				class={cn("absolute right-0 flex", badgeSide === "top" ? "top-0.5" : "-bottom-0.5")}
			>
				<Badge
					class="h-3 min-w-3 rounded-full bg-destructive px-0.5 text-[0.5rem] leading-none text-destructive-foreground tabular-nums"
				>
					{badge}
				</Badge>
			</span>
		{/if}
	</span>
</span>
