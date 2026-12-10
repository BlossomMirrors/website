import { redirect } from '@sveltejs/kit';
import { localizeHref } from '$lib/paraglide/runtime';

export const GET = () => redirect(308, `${localizeHref('/downloads')}#switch`);
