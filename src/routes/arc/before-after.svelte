<script lang="ts">
	import FeatureSection from '$lib/components/page/feature-section.svelte';
	import Plate from '$lib/components/panels/plate.svelte';
	import DesktopArcApp from '$lib/components/desktop/desktop-arc-app.svelte';
	import * as m from '$lib/paraglide/messages';

	// Installing DaVinci Resolve by hand on a typical distribution, missing libraries included
	const commands = [
		'$ unzip DaVinci_Resolve_19.1_Linux.zip',
		'$ sudo ./DaVinci_Resolve_19.1_Linux.run',
		'error: missing packages: libapr1 libaprutil1 libasound2',
		'$ sudo apt install libapr1 libaprutil1 libasound2',
		'$ /opt/resolve/bin/resolve',
		'error: symbol lookup error: libpango-1.0.so.0: undefined symbol: g_once_init_leave_pointer'
	];

	// The terminal types itself out once it scrolls into view, then starts over after a pause.
	// Commands are typed key by key, output appears after a short "running" delay.
	let terminal = $state<HTMLElement>();
	let lines = $state<string[]>([]);
	let typing = $state(false);

	const sleep = (ms: number) => new Promise((done) => setTimeout(done, ms));

	$effect(() => {
		if (!terminal) return;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
			lines = [...commands];
			return;
		}

		let stopped = false;
		let started = false;

		async function play() {
			while (!stopped) {
				lines = [];
				for (const line of commands) {
					if (stopped) return;
					if (line.startsWith('$ ')) {
						lines.push('$ ');
						typing = true;
						await sleep(350);
						for (const char of line.slice(2)) {
							if (stopped) return;
							lines[lines.length - 1] += char;
							await sleep(22 + Math.random() * 40);
						}
						typing = false;
						await sleep(300);
					} else {
						await sleep(700);
						lines.push(line);
						await sleep(500);
					}
				}
				await sleep(6000);
			}
		}

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting && !started) {
					started = true;
					play();
				}
			},
			{ threshold: 0.5 }
		);
		observer.observe(terminal);

		return () => {
			stopped = true;
			observer.disconnect();
		};
	});
</script>

<FeatureSection
	title={[m.arcp_before_title1(), m.arcp_before_title2()]}
	body={m.arcp_before_body()}
>
	<div class="grid gap-4 md:grid-cols-2">
		<div
			class="relative flex min-h-72 flex-col gap-5 overflow-hidden rounded-marketing bg-neutral-950 p-5 font-mono text-sm text-neutral-300 sm:aspect-[4/3] sm:p-6"
		>
			<span class="-mt-1 font-sans text-white">{m.arcp_before_label()}</span>
			<!-- The full text stays invisible underneath, so the box doesn't grow while typing -->
			<div class="grid opacity-80" bind:this={terminal}>
				<div class="invisible flex flex-col gap-1.5 [grid-area:1/1]" aria-hidden="true">
					{#each commands as line (line)}
						<p class="break-words">{line}</p>
					{/each}
				</div>
				<div class="flex flex-col gap-1.5 [grid-area:1/1]">
					{#each lines as line, i (i)}
						<p class={['break-words', line.startsWith('error') && 'text-red-400']}>
							{line}{#if typing && i === lines.length - 1}<span
									class="ms-px inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-neutral-300"
								></span>{/if}
						</p>
					{/each}
					{#if !typing}
						<span class="animate-pulse text-neutral-500">_</span>
					{/if}
				</div>
			</div>
		</div>
		<Plate
			label={m.arcp_after_label()}
			drift={false}
			class="aspect-[4/3] sm:aspect-[4/3] lg:aspect-[4/3]"
		>
			<div class="absolute inset-x-5 top-1/2 flex -translate-y-1/2 flex-col gap-4 sm:inset-x-[12%]">
				<div class="rounded-xl bg-card p-2 text-foreground shadow-2xl">
					<DesktopArcApp id="com.blackmagic.Resolve" installLabel={m.arc_install()} />
				</div>
				<p class="text-center text-sm">{m.arcp_after_hint()}</p>
			</div>
		</Plate>
	</div>
</FeatureSection>
