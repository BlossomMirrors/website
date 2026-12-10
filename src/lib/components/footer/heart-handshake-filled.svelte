<script lang="ts">
	import type { SVGAttributes } from "svelte/elements";

	let { class: className, ...restProps }: SVGAttributes<SVGSVGElement> = $props();

	const maskId = $props.id();
</script>

<svg
	xmlns="http://www.w3.org/2000/svg"
	width="24"
	height="24"
	viewBox="0 0 24 24"
	fill="currentColor"
	class={className}
	{...restProps}
>
	<mask id={maskId}>
		<rect width="24" height="24" fill="white" />
		<g fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
			<path
				d="M12 6l-3.293 3.293a1 1 0 0 0 0 1.414l.543 .543c.69 .69 1.81 .69 2.5 0l1 -1a3.182 3.182 0 0 1 4.5 0l2.25 2.25"
			/>
			<path d="M12.5 15.5l2 2" />
			<path d="M15 13l2 2" />
		</g>
	</mask>
	<path
		mask="url(#{maskId})"
		d="M6.979 3.074a6 6 0 0 1 4.988 1.425l.037 .033l.034 -.03a6 6 0 0 1 4.733 -1.44l.246 .036a6 6 0 0 1 3.364 10.008l-.18 .185l-.048 .041l-7.45 7.379a1 1 0 0 1 -1.313 .082l-.094 -.082l-7.493 -7.422a6 6 0 0 1 3.176 -10.215z"
	/>
</svg>
