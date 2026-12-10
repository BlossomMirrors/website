import { getContext, setContext } from "svelte";

export type DesktopState = {
	startMenuOpen: boolean;
};

const key = Symbol("desktop");

export function setDesktop(state: DesktopState) {
	return setContext(key, state);
}

export function useDesktop() {
	return getContext<DesktopState>(key);
}
