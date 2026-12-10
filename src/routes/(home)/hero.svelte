<script lang="ts">
	import { MediaQuery } from 'svelte/reactivity';
	import SparklesIcon from '@lucide/svelte/icons/sparkles';
	import IconApps from '@tabler/icons-svelte/icons/apps';
	import IconRefresh from '@tabler/icons-svelte/icons/refresh';
	import IconLock from '@tabler/icons-svelte/icons/lock';
	import RecycleIcon from '@lucide/svelte/icons/recycle';
	import Announcement from '$lib/components/elements/announcement.svelte';
	import DownloadCard from '$lib/components/download/download-card.svelte';
	import DesktopSection from '$lib/components/sections/desktop-section.svelte';
	import IconTile from '$lib/components/elements/icon-tile.svelte';
	import Section from '$lib/components/page/section.svelte';
	import { Arrow } from '$lib/components/ui/arrow';
	import { CloudMarchee } from '$lib/components/ui/cloud-marchee';
	import { MiniWindow } from '$lib/components/ui/mini-window';
	import { Switch } from '$lib/components/ui/switch';
	import flower from '$lib/assets/flower.png';
	import arcCart from '$lib/assets/arc-cart.png?enhanced';
	import hubBox from '$lib/assets/hub-box.png?enhanced';
	import * as m from '$lib/paraglide/messages';
	import type { DesktopOS } from '$lib/components/download/isos';

	let { os }: { os: DesktopOS } = $props();

	// On phones the open start menu would cover the whole desktop
	const wide = new MediaQuery('min-width: 768px', false);

	const marquee = [
		m.home_hero_freedom(),
		m.home_hero_software(),
		m.home_hero_networks(),
		m.home_hero_switching(),
		m.home_hero_updates()
	];

	const proRules = [
		{ label: m.home_hero_pro_reset(), icon: IconRefresh },
		{ label: m.home_hero_pro_settings(), icon: IconLock },
		{ label: m.home_hero_pro_apps(), icon: IconApps }
	];
</script>

<Section class="flex flex-col gap-7">
	<Announcement
		icon={SparklesIcon}
		badge={m.home_alpha3_badge()}
		text={m.home_alpha3_text()}
		href="https://help.blossomos.org/latestchangelog"
		cta={m.home_alpha3_cta()}
	/>

	<div
		class="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-20 xl:mx-[calc((100%-max(100%,min(100vw-5rem,96rem)))/2)] xl:grid-cols-[1fr_auto_1fr] xl:gap-x-8 xl:gap-y-10"
	>
		<p
			class="text-center font-serif text-5xl text-text-heading italic md:col-span-2 md:text-6xl xl:col-span-1 xl:col-start-2 xl:row-start-1 xl:self-end"
		>
			{m.home_hero_easier()}
		</p>

		<div
			class="relative mt-10 md:col-span-2 xl:col-span-3 xl:row-start-2 xl:mx-[calc((100%-min(100vw,80rem))/2+1rem)]"
		>
			<CloudMarchee class="text-5xl sm:text-7xl lg:text-8xl">
				{#each marquee as text (text)}
					<span>{text}</span>
					<span aria-hidden="true">-</span>
				{/each}
			</CloudMarchee>
		</div>

		<!-- Swipeable row on phones; from md up the wrapper dissolves and the windows sit in the grid -->
		<div
			class="-mx-4 flex snap-x snap-mandatory [scrollbar-width:none] items-end gap-4 overflow-x-auto px-4 pt-14 pb-8 md:contents"
		>
			<div
				class="w-full max-w-md animate-float justify-self-center motion-reduce:animate-none max-md:w-[82%] max-md:max-w-sm max-md:shrink-0 max-md:snap-center xl:col-start-1 xl:row-start-1 xl:ml-10 xl:max-w-[min(28rem,calc(100%-2.5rem))] xl:justify-self-start"
			>
				<MiniWindow
					class="max-w-sm"
					title="Arc Software"
					buttonlabel={m.learn_more()}
					buttonhref="/arc"
				>
					<div class="flex items-center gap-4">
						<div class="w-12 shrink-0">
							<enhanced:img src={arcCart} alt="" sizes="48px" class="w-full" />
						</div>
						<p>{m.home_hero_arc()}</p>
					</div>
				</MiniWindow>
			</div>

			<div
				class="w-full max-w-md animate-float justify-self-center [animation-delay:-2s] motion-reduce:animate-none max-md:w-[82%] max-md:max-w-sm max-md:shrink-0 max-md:snap-center xl:col-start-3 xl:row-start-1 xl:justify-self-end"
			>
				<MiniWindow
					class="max-w-sm"
					title="BlossomOS Pro"
					buttonlabel={m.learn_more()}
					buttonhref="/pro"
				>
					<div class="flex flex-col gap-3">
						<div
							class="flex max-h-[4.875rem] flex-col gap-1.5 overflow-hidden [mask-image:linear-gradient(to_bottom,black_45%,transparent)]"
							inert
							aria-hidden="true"
						>
							{#each proRules as rule (rule.label)}
								<div
									class="flex items-center gap-2 rounded-md bg-surface-highest px-3 py-2 text-xs"
								>
									<rule.icon class="size-4 shrink-0 text-text-tertiary" />
									<span class="flex-1">{rule.label}</span>
									<Switch checked />
								</div>
							{/each}
						</div>
						<p>{m.home_hero_pro()}</p>
					</div>
				</MiniWindow>
			</div>

			<Arrow
				from={[8, 110]}
				to={[300, 190]}
				bow={0.4}
				padEnd={4}
				headSize={12}
				stroke-width={3}
				class="hidden h-50 w-80 text-text-primary xl:col-start-2 xl:row-start-3 xl:-ml-28 xl:block xl:translate-y-6 xl:self-end"
			/>

			<div
				class="relative isolate w-full max-w-md animate-float justify-self-center [animation-delay:-4s] motion-reduce:animate-none max-md:w-[82%] max-md:max-w-sm max-md:shrink-0 max-md:snap-center xl:col-start-1 xl:row-start-3 xl:mt-16 xl:justify-self-start"
			>
				<img
					src={flower}
					alt=""
					class="pointer-events-none absolute -top-44 -right-20 -z-10 w-52 max-xl:hidden"
				/>
				<MiniWindow
					class="max-w-sm"
					title="BlossomOS Switch"
					buttonlabel={m.learn_more()}
					buttonhref="/downloads#switch"
				>
					<div class="flex items-center gap-4">
						<IconTile icon={RecycleIcon} size="lg" />
						<p>{m.home_hero_switch()}</p>
					</div>
				</MiniWindow>
			</div>

			<div
				class="relative w-full max-w-sm animate-float justify-self-center pt-12 [animation-delay:-3s] motion-reduce:animate-none max-md:w-[82%] max-md:max-w-sm max-md:shrink-0 max-md:snap-center xl:col-start-3 xl:row-start-3 xl:justify-self-end"
			>
				<enhanced:img
					src={hubBox}
					alt=""
					sizes="128px"
					class="pointer-events-none absolute top-0 left-1/2 z-10 w-58 -translate-x-1/2 -translate-y-6 drop-shadow-xl"
				/>
				<MiniWindow
					class="max-w-sm"
					title="Blossom Hub"
					buttonlabel={m.learn_more()}
					buttonhref="/hub"
				>
					<p class="pt-16">{m.home_hero_hub()}</p>
				</MiniWindow>
			</div>
		</div>
	</div>

	<DownloadCard {os} class="mx-auto w-full max-w-3xl" />

	<DesktopSection startMenuOpen={wide.current} class="mt-12 md:mt-20" />
</Section>
