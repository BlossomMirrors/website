<script lang="ts" module>
	const auth = 'https://auth.blossomos.org';

	type Session = { user: { name: string; email: string; image?: string | null } } | null;

	export type AccountMenuLabels = {
		account: string;
		title: string;
		logIn: string;
		services: string;
		settings: string;
		logOut: string;
	};

	export const accountMenuLabels: AccountMenuLabels = {
		account: 'Account',
		title: 'Blossom Account',
		logIn: 'Log in / Sign up',
		services: 'View services',
		settings: 'View settings',
		logOut: 'Log out'
	};
</script>

<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import * as Avatar from '$lib/components/ui/avatar';
	import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
	import type { ComponentProps } from 'svelte';
	import { cn } from '$lib/utils';
	import IconUser from '@tabler/icons-svelte/icons/user';
	import IconLogin from '@tabler/icons-svelte/icons/login';
	import IconLogout from '@tabler/icons-svelte/icons/logout';
	import IconApps from '@tabler/icons-svelte/icons/apps';
	import IconSettings from '@tabler/icons-svelte/icons/settings';

	let {
		open = $bindable(false),
		side,
		align = 'end',
		labels,
		contentProps,
		class: className
	}: {
		open?: boolean;
		side?: 'top' | 'right' | 'bottom' | 'left';
		align?: 'start' | 'center' | 'end';
		labels?: Partial<AccountMenuLabels>;
		contentProps?: Partial<ComponentProps<typeof DropdownMenu.Content>>;
		class?: string;
	} = $props();

	const l = $derived({ ...accountMenuLabels, ...labels });

	let session = $state<Session>(null);

	const initials = $derived(
		session?.user.name
			.split(' ')
			.map((part) => part[0])
			.join('')
			.slice(0, 2)
			.toUpperCase()
	);

	$effect(() => {
		fetch(`${auth}/api/auth/get-session`, { credentials: 'include' })
			.then((res) => (res.ok ? res.json() : null))
			.then((data: Session) => (session = data))
			.catch(() => (session = null));
	});

	async function signOut() {
		await fetch(`${auth}/api/auth/sign-out`, { method: 'POST', credentials: 'include' }).catch(
			() => {}
		);
		session = null;
	}
</script>

<DropdownMenu.Root bind:open>
	<DropdownMenu.Trigger>
		{#snippet child({ props })}
			<Button
				{...props}
				variant="ghost"
				size="icon"
				class={cn('rounded-full', className)}
				aria-label={l.account}
			>
				<Avatar.Root>
					{#if session?.user.image}
						<Avatar.Image src={session.user.image} alt={session.user.name} />
					{/if}
					<Avatar.Fallback>
						{#if initials}
							{initials}
						{:else}
							<IconUser />
						{/if}
					</Avatar.Fallback>
				</Avatar.Root>
			</Button>
		{/snippet}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content {side} {align} class="w-56" {...contentProps}>
		{#if session}
			<DropdownMenu.Group>
				<DropdownMenu.Label class="flex flex-col">
					<span class="truncate text-sm text-foreground">{session.user.name}</span>
					<span class="truncate font-normal">{session.user.email}</span>
				</DropdownMenu.Label>
				<DropdownMenu.Item>
					{#snippet child({ props })}
						<a {...props} href="{auth}/dashboard"><IconApps />{l.services}</a>
					{/snippet}
				</DropdownMenu.Item>
				<DropdownMenu.Item>
					{#snippet child({ props })}
						<a {...props} href="{auth}/dashboard"><IconSettings />{l.settings}</a>
					{/snippet}
				</DropdownMenu.Item>
			</DropdownMenu.Group>
			<DropdownMenu.Separator />
			<DropdownMenu.Item variant="destructive" onSelect={signOut}>
				<IconLogout />{l.logOut}
			</DropdownMenu.Item>
		{:else}
			<DropdownMenu.Group>
				<DropdownMenu.Label>{l.title}</DropdownMenu.Label>
				<DropdownMenu.Item>
					{#snippet child({ props })}
						<a {...props} href="{auth}/login"><IconLogin />{l.logIn}</a>
					{/snippet}
				</DropdownMenu.Item>
			</DropdownMenu.Group>
		{/if}
	</DropdownMenu.Content>
</DropdownMenu.Root>
