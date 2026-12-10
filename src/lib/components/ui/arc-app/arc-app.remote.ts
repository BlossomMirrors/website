import { error } from "@sveltejs/kit";
import { query } from "$app/server";
import { arcApi, type ArcAppData } from "./arc-app-state.svelte.js";

export const getArcApp = query("unchecked", async (url: string) => {
	if (!url.startsWith(`${arcApi}/`)) error(400, "Not an Arc app URL");
	const res = await fetch(url, { signal: AbortSignal.timeout(3000) });
	return res.ok ? ((await res.json()) as ArcAppData) : undefined;
});
