<script lang="ts" module>
	import leftPtr from '$lib/assets/cursors/left_ptr.svg';
	import hand1 from '$lib/assets/cursors/hand1.svg';
	import grabbing from '$lib/assets/cursors/grabbing.svg';
	import topSide from '$lib/assets/cursors/top_side.svg';
	import bottomSide from '$lib/assets/cursors/bottom_side.svg';
	import leftSide from '$lib/assets/cursors/left_side.svg';
	import rightSide from '$lib/assets/cursors/right_side.svg';
	import topLeftCorner from '$lib/assets/cursors/top_left_corner.svg';
	import topRightCorner from '$lib/assets/cursors/top_right_corner.svg';
	import bottomLeftCorner from '$lib/assets/cursors/bottom_left_corner.svg';
	import bottomRightCorner from '$lib/assets/cursors/bottom_right_corner.svg';
	import hand2 from '$lib/assets/cursors/hand2.svg';
	import xterm from '$lib/assets/cursors/xterm.svg';
	import verticalText from '$lib/assets/cursors/vertical_text.svg';
	import questionArrow from '$lib/assets/cursors/question_arrow.svg';
	import contextMenu from '$lib/assets/cursors/context_menu.svg';
	import plus from '$lib/assets/cursors/plus.svg';
	import crosshair from '$lib/assets/cursors/crosshair.svg';
	import move from '$lib/assets/cursors/move.svg';
	import crossedCircle from '$lib/assets/cursors/crossed_circle.svg';
	import dndNoDrop from '$lib/assets/cursors/dnd_no_drop.svg';
	import dndLink from '$lib/assets/cursors/dnd_link.svg';
	import copy from '$lib/assets/cursors/copy.svg';
	import zoomIn from '$lib/assets/cursors/zoom_in.svg';
	import zoomOut from '$lib/assets/cursors/zoom_out.svg';
	import sbHDoubleArrow from '$lib/assets/cursors/sb_h_double_arrow.svg';
	import sbVDoubleArrow from '$lib/assets/cursors/sb_v_double_arrow.svg';
	import fdDoubleArrow from '$lib/assets/cursors/fd_double_arrow.svg';
	import bdDoubleArrow from '$lib/assets/cursors/bd_double_arrow.svg';

	export const cursorTypes = [
		'default',
		'pointer',
		'text',
		'vertical-text',
		'help',
		'wait',
		'progress',
		'context-menu',
		'cell',
		'crosshair',
		'move',
		'grab',
		'grabbing',
		'not-allowed',
		'no-drop',
		'alias',
		'copy',
		'all-scroll',
		'zoom-in',
		'zoom-out',
		'col-resize',
		'row-resize',
		'ew-resize',
		'ns-resize',
		'nesw-resize',
		'nwse-resize',
		'n-resize',
		'e-resize',
		's-resize',
		'w-resize',
		'ne-resize',
		'nw-resize',
		'se-resize',
		'sw-resize'
	] as const;

	export type CursorType = (typeof cursorTypes)[number];

	export type CursorImage =
		string | { src: string | string[]; x?: number; y?: number; delay?: number };

	export type Cursors = Partial<Record<CursorType, CursorImage>>;

	const wait = Object.values(
		import.meta.glob<string>('$lib/assets/cursors/wait/*.svg', { eager: true, import: 'default' })
	);
	const leftPtrWatch = Object.values(
		import.meta.glob<string>('$lib/assets/cursors/left_ptr_watch/*.svg', {
			eager: true,
			import: 'default'
		})
	);

	export const defaultCursors: Cursors = {
		default: { src: leftPtr, x: 4, y: 2 },
		pointer: { src: hand2, x: 9, y: 1 },
		text: { src: xterm, x: 10, y: 10 },
		'vertical-text': { src: verticalText, x: 10, y: 10 },
		help: { src: questionArrow, x: 3, y: 7 },
		wait: { src: wait, x: 10, y: 10, delay: 40 },
		progress: { src: leftPtrWatch, x: 4, y: 2, delay: 40 },
		'context-menu': { src: contextMenu, x: 4, y: 2 },
		cell: { src: plus, x: 10, y: 10 },
		crosshair: { src: crosshair, x: 10, y: 10 },
		move: { src: move, x: 10, y: 10 },
		grab: { src: hand1, x: 10, y: 10 },
		grabbing: { src: grabbing, x: 10, y: 10 },
		'not-allowed': { src: crossedCircle, x: 10, y: 10 },
		'no-drop': { src: dndNoDrop, x: 8, y: 5 },
		alias: { src: dndLink, x: 8, y: 5 },
		copy: { src: copy, x: 4, y: 2 },
		'all-scroll': { src: move, x: 10, y: 10 },
		'zoom-in': { src: zoomIn, x: 9, y: 9 },
		'zoom-out': { src: zoomOut, x: 9, y: 9 },
		'col-resize': { src: sbHDoubleArrow, x: 10, y: 10 },
		'row-resize': { src: sbVDoubleArrow, x: 10, y: 10 },
		'ew-resize': { src: sbHDoubleArrow, x: 10, y: 10 },
		'ns-resize': { src: sbVDoubleArrow, x: 10, y: 10 },
		'nesw-resize': { src: fdDoubleArrow, x: 10, y: 10 },
		'nwse-resize': { src: bdDoubleArrow, x: 10, y: 10 },
		'n-resize': { src: topSide, x: 10, y: 3 },
		's-resize': { src: bottomSide, x: 10, y: 17 },
		'w-resize': { src: leftSide, x: 3, y: 10 },
		'e-resize': { src: rightSide, x: 17, y: 10 },
		'nw-resize': { src: topLeftCorner, x: 3, y: 3 },
		'ne-resize': { src: topRightCorner, x: 17, y: 3 },
		'sw-resize': { src: bottomLeftCorner, x: 3, y: 17 },
		'se-resize': { src: bottomRightCorner, x: 17, y: 17 }
	};

	const nonTextInputs = [
		'button',
		'submit',
		'reset',
		'checkbox',
		'radio',
		'range',
		'color',
		'file',
		'image'
	];

	function isEditable(el: Element) {
		if (el instanceof HTMLTextAreaElement) return !el.disabled;
		if (el instanceof HTMLInputElement) return !el.disabled && !nonTextInputs.includes(el.type);
		return el instanceof HTMLElement && el.isContentEditable;
	}

	function isOverText(x: number, y: number) {
		const node =
			document.caretPositionFromPoint?.(x, y)?.offsetNode ??
			document.caretRangeFromPoint?.(x, y)?.startContainer;
		if (!(node instanceof Text) || !node.data.trim()) return false;
		if (node.parentElement && getComputedStyle(node.parentElement).userSelect === 'none')
			return false;
		const range = document.createRange();
		range.selectNodeContents(node);
		return Array.from(range.getClientRects()).some(
			(rect) => x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom
		);
	}
</script>

<script lang="ts">
	import { cn, type WithElementRef } from '$lib/utils';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		class: className,
		cursors,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & { cursors?: Cursors } = $props();

	const resolved = $derived<Cursors>({ ...defaultCursors, ...cursors });

	type Active = {
		el: HTMLElement | SVGElement;
		natural: string;
		type: string;
		inline: string;
		priority: string;
		applied: string;
	};

	let active: Active | null = null;
	let point = { x: 0, y: 0 };
	let frame = 0;
	let timer: ReturnType<typeof setInterval> | undefined;

	function ownsCursor({ el, applied }: Active) {
		return applied !== '' && el.style.getPropertyValue('cursor') === applied;
	}

	function apply(current: Active, value: string) {
		current.el.style.setProperty('cursor', value, 'important');
		current.applied = current.el.style.getPropertyValue('cursor');
	}

	function restore(current: Active) {
		clearInterval(timer);
		if (ownsCursor(current))
			current.el.style.setProperty('cursor', current.inline, current.priority);
		current.applied = '';
	}

	function release() {
		if (active) restore(active);
		active = null;
	}

	function show() {
		if (!active || active.natural.includes('url(')) return;
		const type =
			active.natural === 'auto'
				? isEditable(active.el) || isOverText(point.x, point.y)
					? 'text'
					: 'default'
				: active.natural;
		if (type === active.type) return;
		active.type = type;
		const image = resolved[type as CursorType];
		if (!image) return restore(active);
		clearInterval(timer);
		const { src, x = 0, y = 0, delay = 40 } = typeof image === 'string' ? { src: image } : image;
		const frames = [src].flat();
		const value = (index: number) => `url("${frames[index]}") ${x} ${y}, ${type}`;
		const current = active;
		apply(current, value(0));
		if (frames.length < 2) return;
		let index = 0;
		timer = setInterval(() => {
			if (!current.el.isConnected) return release();
			index = (index + 1) % frames.length;
			apply(current, value(index));
		}, delay);
	}

	function take(el: EventTarget | null) {
		release();
		if (!(el instanceof HTMLElement || el instanceof SVGElement)) return;
		active = {
			el,
			natural: getComputedStyle(el).cursor,
			type: '',
			inline: el.style.getPropertyValue('cursor'),
			priority: el.style.getPropertyPriority('cursor'),
			applied: ''
		};
		show();
	}

	function refresh(fallback: EventTarget | null = null) {
		cancelAnimationFrame(frame);
		frame = requestAnimationFrame(() => take(active?.el ?? fallback));
	}

	function locate(e: PointerEvent) {
		point = { x: e.clientX, y: e.clientY };
		return e.pointerType !== 'touch';
	}

	function track(e: PointerEvent) {
		if (locate(e)) take(e.target);
	}

	function move(e: PointerEvent) {
		if (locate(e) && active?.natural === 'auto') show();
	}

	function press(e: PointerEvent) {
		if (locate(e)) refresh(e.target);
	}

	function changed(records: MutationRecord[]) {
		const current = active;
		if (!current) return;
		const relevant = records.some(
			({ attributeName, target }) =>
				attributeName !== 'style' ||
				(target === current.el ? !ownsCursor(current) : target.contains(current.el))
		);
		if (relevant) refresh();
	}

	$effect(() => {
		const area = ref;
		if (!area) return;
		const observer = new MutationObserver(changed);
		observer.observe(area, { attributes: true, subtree: true });
		observer.observe(document.documentElement, { attributeFilter: ['class', 'style'] });
		observer.observe(document.body, { attributeFilter: ['class', 'style'] });
		area.addEventListener('pointerover', track);
		area.addEventListener('pointermove', move);
		area.addEventListener('pointerdown', press);
		area.addEventListener('pointerup', press);
		area.addEventListener('pointerleave', release);
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
			area.removeEventListener('pointerover', track);
			area.removeEventListener('pointermove', move);
			area.removeEventListener('pointerdown', press);
			area.removeEventListener('pointerup', press);
			area.removeEventListener('pointerleave', release);
			release();
		};
	});
</script>

<div bind:this={ref} data-slot="cursor-area" class={cn(className)} {...restProps}>
	{@render children?.()}
</div>
