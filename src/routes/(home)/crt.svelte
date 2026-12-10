<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { MonitorHero } from '$lib/components/ui/monitor-hero';
	import rays from '$lib/assets/blossom/rays.webp';
	import raysDark from '$lib/assets/blossom/rays-dark.webp';
</script>

<section>
	<MonitorHero wallpaper={rays} darkWallpaper={raysDark} class="mx-[calc(50%-50vw)] w-auto">
		<span>{m.crt_header1()}</span>
		<span>{m.crt_header2()}</span>
		<p
			class="mt-[4cqw] font-sans text-base leading-relaxed font-normal text-pretty normal-case @3xl/monitor-hero:mt-[1.2cqw] @3xl/monitor-hero:max-w-[min(52cqw,48rem)]"
		>
			{m.crt_description()}
		</p>
	</MonitorHero>
</section>
