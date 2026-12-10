<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { MonitorHero } from '$lib/components/ui/monitor-hero';
	import rays from '$lib/assets/blossom/rays.webp';
	import raysDark from '$lib/assets/blossom/rays-dark.webp';
</script>

<section class="py-10 md:py-16">
	<MonitorHero wallpaper={rays} darkWallpaper={raysDark} class="mx-[calc(50%-50vw)] w-auto">
		<span>{m.crt_header1()}</span>
		<span>{m.crt_header2()}</span>
		<p
			class="mt-[5cqw] font-sans text-base leading-relaxed font-normal text-pretty normal-case @3xl/monitor-hero:mt-[1.5cqw] @3xl/monitor-hero:max-w-[56cqw] @3xl/monitor-hero:text-[max(1rem,1.4cqw)]"
		>
			{m.crt_description()}
		</p>
	</MonitorHero>
</section>
