import { browser } from "$app/environment";
import defaultIcon from "$lib/assets/arc-app/default.svg";
import { UseCachedFetch } from "$lib/hooks/use-cached-fetch.svelte.js";
import { getLocale } from "$lib/paraglide/runtime";
import { getArcApp } from "./arc-app.remote";
import type { HTMLAttributes } from "svelte/elements";
import type { Snippet } from "svelte";

export { default as arcIcon } from "$lib/assets/arc-app/arc.svg";

export const arcApi = "https://arpi.blossomos.org/api/v1/apps";

export type ArcAppVariant = "card" | "row" | "inline";

export type ArcAppData = {
	id: string;
	name: string;
	summary?: string;
	developer_name?: string;
	verified?: boolean;
	license?: string;
	content_rating?: string;
	homepage_url?: string | null;
};

export type ArcAppProps = HTMLAttributes<HTMLElement> & {
	id: string;
	lang?: string;
	label?: string;
	children?: Snippet;
};

export class ArcAppState {
	#data: UseCachedFetch<ArcAppData>;
	#failedIcon = $state<string>();
	#id: () => string;

	constructor(id: () => string, lang: () => string | undefined) {
		this.#id = id;
		this.#data = new UseCachedFetch(
			() => {
				if (!id()) return;
				const locale = lang() ?? (browser ? document.documentElement.lang : getLocale());
				return `${arcApi}/${encodeURIComponent(id())}?lang=${encodeURIComponent(locale)}`;
			},
			{ load: (url) => getArcApp(url) }
		);
	}

	get app() {
		return this.#data.current;
	}

	get promise() {
		return this.#data.promise;
	}

	// No "//": after it the browser parses a host, and IDs like lutris:affinity-studio
	// would turn into an invalid port. Arc accepts both forms.
	get url() {
		return `appstream:${this.#id()}`;
	}

	get iconUrl() {
		return `${arcApi}/${encodeURIComponent(this.#id())}/icon`;
	}

	get icon() {
		return this.#failedIcon === this.iconUrl ? defaultIcon : this.iconUrl;
	}

	get name() {
		return this.app?.name ?? this.#id();
	}

	iconError = () => {
		this.#failedIcon = this.iconUrl;
	};

	open = () => {
		window.location.href = this.url;
	};
}
