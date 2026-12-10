<script lang="ts">
	import IconHome from '@tabler/icons-svelte/icons/home';
	import IconUsersGroup from '@tabler/icons-svelte/icons/users-group';
	import IconUser from '@tabler/icons-svelte/icons/user';
	import IconBuilding from '@tabler/icons-svelte/icons/building';
	import IconApps from '@tabler/icons-svelte/icons/apps';
	import IconCloud from '@tabler/icons-svelte/icons/cloud';
	import IconDeviceDesktop from '@tabler/icons-svelte/icons/device-desktop';
	import IconServer from '@tabler/icons-svelte/icons/server';
	import IconMail from '@tabler/icons-svelte/icons/mail';
	import IconSchool from '@tabler/icons-svelte/icons/school';
	import IconVideo from '@tabler/icons-svelte/icons/video';
	import IconChevronRight from '@tabler/icons-svelte/icons/chevron-right';
	import FeatureSection from '$lib/components/page/feature-section.svelte';
	import { Window } from '$lib/components/ui/window';
	import logo from '$lib/assets/blossom/logo.svg';
	import * as m from '$lib/paraglide/messages';

	// Mirrors the Hub dashboard from the InnoRocket deck; the product UI is in English
	const nav = [
		{ icon: IconHome, label: 'Home', active: true },
		{ icon: IconUsersGroup, label: 'Workgroups' },
		{ icon: IconUser, label: 'User Accounts' },
		{ icon: IconBuilding, label: 'Sites' },
		{ icon: IconApps, label: 'Apps' },
		{ icon: IconCloud, label: 'Online Services' }
	];

	const groups = [
		{ tag: 'EV', name: 'Everyone', note: 'Base group', count: 142 },
		{ tag: 'AC', name: 'Accounting', note: 'Finance & payroll', count: 18 },
		{ tag: 'MK', name: 'Marketing', note: 'Campaigns & brand', count: 24 },
		{ tag: 'IT', name: 'IT Operations', note: 'Infrastructure & support', count: 12 }
	];

	const rooms = [
		{ name: 'Room A-12', pcs: ['PC-A12-01', 'PC-A12-02'], online: [true, true] },
		{ name: 'Room A-13', pcs: ['PC-A13-07', 'PC-A13-08'], online: [true, false] }
	];

	const services = [
		{ icon: IconServer, name: 'Nextcloud', note: 'Files & sync', running: true },
		{ icon: IconMail, name: 'Email', note: 'Mailboxes', running: true },
		{ icon: IconSchool, name: 'Moodle', note: 'Courses & LMS', running: false },
		{ icon: IconVideo, name: 'Jitsi Meet', note: 'Video calls', running: true }
	];
</script>

{#snippet hubIcon()}
	<img src={logo} alt="" />
{/snippet}

<FeatureSection title={[m.hubp_dash_title1(), m.hubp_dash_title2()]} body={m.hubp_dash_body()}>
	<div class="overflow-hidden rounded-marketing drop-shadow-2xl" inert>
		<Window
			title="Blossom Hub"
			icon={hubIcon}
			class="aspect-auto bg-card select-none"
			contentClass="p-0"
		>
			<div class="grid text-sm md:grid-cols-[13rem_1fr]">
				<aside class="hidden flex-col gap-1 border-e border-border p-3 md:flex">
					{#each nav as item (item.label)}
						<span
							class={[
								'flex items-center gap-2 rounded-md px-2.5 py-1.5',
								item.active && 'bg-primary/12 text-primary'
							]}
						>
							<item.icon class="size-4" />
							{item.label}
						</span>
					{/each}
				</aside>
				<div class="grid gap-3 bg-surface-low p-3 lg:grid-cols-[1fr_16rem]">
					<div class="flex flex-col gap-3">
						<div class="rounded-lg bg-card p-3">
							<p class="mb-2 text-xs text-muted-foreground">Workgroups</p>
							{#each groups as group (group.tag)}
								<div class="flex items-center gap-3 py-1.5">
									<span
										class="flex size-8 items-center justify-center rounded-md bg-primary/10 text-xs font-semibold text-primary"
										>{group.tag}</span
									>
									<span class="flex flex-1 flex-col">
										<span class="font-medium">{group.name}</span>
										<span class="text-xs text-muted-foreground">{group.note}</span>
									</span>
									<span class="text-xs text-muted-foreground">{group.count}</span>
									<IconChevronRight class="size-4 text-muted-foreground" />
								</div>
							{/each}
						</div>
						<div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
							{#each services as service (service.name)}
								<div class="flex flex-col gap-2 rounded-lg bg-card p-3">
									<div class="flex items-center justify-between">
										<span
											class="flex size-8 items-center justify-center rounded-md bg-primary/10 text-primary"
										>
											<service.icon class="size-4" />
										</span>
										<span
											class="text-xs {service.running ? 'text-green-600' : 'text-muted-foreground'}"
										>
											● {service.running ? 'Running' : 'Available'}
										</span>
									</div>
									<span class="font-medium">{service.name}</span>
									<span class="text-xs text-muted-foreground">{service.note}</span>
								</div>
							{/each}
						</div>
					</div>
					<div class="flex flex-col gap-3">
						<div class="rounded-lg bg-card p-3">
							<p class="text-xs text-muted-foreground">Computers Online</p>
							<p class="mt-1 text-3xl font-semibold">
								48 <span class="text-base text-muted-foreground">/ 200</span>
							</p>
							<div class="mt-2 h-1.5 rounded-full bg-muted">
								<div class="h-full w-[24%] rounded-full bg-primary"></div>
							</div>
						</div>
						<div class="flex flex-1 flex-col gap-1 rounded-lg bg-card p-3">
							<p class="mb-1 text-xs text-muted-foreground">Building North</p>
							{#each rooms as room (room.name)}
								<span class="flex items-center gap-2 font-medium">
									<IconBuilding class="size-3.5" />
									{room.name}
								</span>
								{#each room.pcs as pc, i (pc)}
									<span class="flex items-center gap-2 ps-5 text-xs">
										<IconDeviceDesktop class="size-3.5" />
										<span class="flex-1">{pc}</span>
										<span
											class="size-2 rounded-full {room.online[i]
												? 'bg-green-500'
												: 'bg-muted-foreground/30'}"
										></span>
									</span>
								{/each}
							{/each}
						</div>
					</div>
				</div>
			</div>
		</Window>
	</div>
	<p class="-mt-6 text-xs text-muted-foreground md:-mt-10">{m.hubp_dash_note()}</p>
</FeatureSection>
