import { getContext, setContext } from 'svelte';

const key = Symbol('select-placement');
const fallbackHeight = 120;
const sideOffset = 4;

export class SelectPlacement {
	side = $state<'top' | 'bottom'>('bottom');
	height = 0;

	predict(trigger: HTMLElement) {
		if (trigger.dataset.state === 'open') return;
		const rect = trigger.getBoundingClientRect();
		const below = window.innerHeight - rect.bottom;
		const needed = (this.height || fallbackHeight) + sideOffset;
		this.side = below >= needed || below >= rect.top ? 'bottom' : 'top';
	}

	measure(content: HTMLElement) {
		const side = content.dataset.side;
		if (side === 'top' || side === 'bottom') this.side = side;
		this.height = content.scrollHeight;
	}
}

export function setSelectPlacement() {
	return setContext(key, new SelectPlacement());
}

export function getSelectPlacement() {
	return getContext<SelectPlacement | undefined>(key);
}
