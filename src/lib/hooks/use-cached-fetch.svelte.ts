import { browser } from "$app/environment";
import { hydratable, untrack } from "svelte";

const storagePrefix = "cached-fetch:";
const maxAge = 5 * 60 * 1000;
const timeout = 3000;

const requests: Record<string, Promise<unknown> | undefined> = {};
const values: Record<string, { value: unknown; time: number } | undefined> = {};

function read<T>(url: string): T | undefined {
	const entry = values[url];
	if (entry) return entry.value as T;
	try {
		const value = localStorage.getItem(storagePrefix + url);
		return value === null ? undefined : JSON.parse(value);
	} catch {
		return undefined;
	}
}

function write(url: string, value: unknown) {
	values[url] = { value, time: Date.now() };
	if (!browser) return;
	try {
		localStorage.setItem(storagePrefix + url, JSON.stringify(value));
	} catch {
		return;
	}
}

type Loader<T> = (url: string) => Promise<T | undefined>;

function fetchJson<T>(url: string): Promise<T | undefined> {
	return fetch(url, { signal: AbortSignal.timeout(timeout) }).then((res) =>
		res.ok ? (res.json() as Promise<T>) : undefined
	);
}

function load<T>(url: string, loader: Loader<T>): Promise<T | undefined> {
	let request = requests[url] as Promise<T | undefined> | undefined;
	if (!request) {
		request = loader(url).then((value) => {
			if (value === undefined) delete requests[url];
			else write(url, value);
			return value;
		});
		requests[url] = request;
		request.catch(() => delete requests[url]);
	}
	return request;
}

function serverValue<T>(url: string, loader: Loader<T>): T | Promise<T | undefined> {
	const entry = values[url];
	if (!entry) return load(url, loader).catch(() => undefined);
	if (Date.now() - entry.time > maxAge) {
		delete requests[url];
		load(url, loader).catch(() => {});
	}
	return entry.value as T;
}

export class UseCachedFetch<T> {
	#current = $state<T>();
	#url: string | undefined;
	readonly fallback?: T;
	readonly promise: Promise<T | undefined>;

	constructor(
		url: () => string | undefined,
		{ fallback, load: custom }: { fallback?: T; load?: Loader<T> } = {}
	) {
		this.fallback = fallback;
		const loader = custom ?? fetchJson;
		const key = (this.#url = url());
		const initial = key
			? hydratable(storagePrefix + key, () =>
					browser ? read<T>(key) : custom && serverValue(key, custom)
				)
			: undefined;
		if (!(initial instanceof Promise)) this.#current = initial;
		this.promise = Promise.resolve(initial).then((value) => (this.#current = value));

		$effect(() => {
			const key = url();
			if (!key) return;
			if (key !== this.#url || untrack(() => this.#current) === undefined) {
				this.#url = key;
				this.#current = read<T>(key);
			}
			let active = true;
			load(key, loader)
				.then((value) => {
					if (active && value !== undefined) this.#current = value;
				})
				.catch(() => {});
			return () => {
				active = false;
			};
		});
	}

	get current() {
		return this.#current ?? this.fallback;
	}
}
