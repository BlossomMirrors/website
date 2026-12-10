import Root from "./arc-app.svelte";
import Card from "./arc-app-card.svelte";
import Row from "./arc-app-row.svelte";
import Inline from "./arc-app-inline.svelte";

export {
	arcApi,
	ArcAppState,
	type ArcAppData,
	type ArcAppProps,
	type ArcAppVariant,
} from "./arc-app-state.svelte.js";

export {
	Root,
	Card,
	Row,
	Inline,
	//
	Root as ArcApp,
	Card as ArcAppCard,
	Row as ArcAppRow,
	Inline as ArcAppInline,
};
