<script lang="ts">
	import IconTool from '@tabler/icons-svelte/icons/tool';
	import IconBuildingStore from '@tabler/icons-svelte/icons/building-store';
	import IconSchool from '@tabler/icons-svelte/icons/school';
	import IconBuildingBank from '@tabler/icons-svelte/icons/building-bank';
	import IconBuilding from '@tabler/icons-svelte/icons/building';
	import IconBriefcase from '@tabler/icons-svelte/icons/briefcase';
	import IconStethoscope from '@tabler/icons-svelte/icons/stethoscope';
	import logo from '$lib/assets/blossom/logo.svg';

	// Blossom hands licences to partners, and each partner looks after a handful of
	// customers. Positions are percent of the box; the dashes flow from left to right.
	const blossom = { x: 12, y: 50 };
	const partners = [
		{ x: 48, y: 18 },
		{ x: 48, y: 50 },
		{ x: 48, y: 82 }
	];
	const icons = [
		IconBuildingStore,
		IconSchool,
		IconBuildingBank,
		IconBriefcase,
		IconBuilding,
		IconStethoscope,
		IconBuildingStore,
		IconBuilding,
		IconSchool
	];
	const customers = icons.map((icon, i) => ({
		icon,
		partner: Math.floor(i / 3),
		x: 86 + (i % 2) * 6,
		y: 6 + i * 11
	}));
</script>

<div class="relative aspect-[5/4] w-full" aria-hidden="true">
	<svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-0 size-full">
		{#each partners as p, i (i)}
			<line
				x1={blossom.x}
				y1={blossom.y}
				x2={p.x}
				y2={p.y}
				class="flow stroke-marketing-secondary"
				vector-effect="non-scaling-stroke"
			/>
		{/each}
		{#each customers as c, i (i)}
			<line
				x1={partners[c.partner].x}
				y1={partners[c.partner].y}
				x2={c.x}
				y2={c.y}
				class="flow stroke-marketing-secondary/60"
				vector-effect="non-scaling-stroke"
			/>
		{/each}
	</svg>

	<span
		class="absolute flex size-24 -translate-1/2 items-center justify-center rounded-full bg-marketing-white p-4 shadow-2xl"
		style="left: {blossom.x}%; top: {blossom.y}%"
	>
		<img src={logo} alt="" class="size-full" />
	</span>
	{#each partners as p, i (i)}
		<span
			class="absolute flex size-14 -translate-1/2 items-center justify-center rounded-full bg-marketing-white text-marketing-primary ring-8 ring-marketing-secondary/20"
			style="left: {p.x}%; top: {p.y}%"
		>
			<IconTool class="size-7" stroke={2} />
		</span>
	{/each}
	{#each customers as c, i (i)}
		<span
			class="absolute flex size-10 -translate-1/2 items-center justify-center rounded-lg border-2 border-marketing-secondary bg-marketing-primary text-marketing-secondary"
			style="left: {c.x}%; top: {c.y}%"
		>
			<c.icon class="size-5" stroke={2} />
		</span>
	{/each}
</div>

<style>
	.flow {
		stroke-width: 2;
		stroke-dasharray: 4 6;
		animation: flow 1.2s linear infinite;
	}

	@keyframes flow {
		to {
			stroke-dashoffset: -10;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.flow {
			animation: none;
		}
	}
</style>
