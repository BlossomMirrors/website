import { detectOS } from '$lib/components/download/isos';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ request }) => ({
	os: detectOS(request.headers.get('user-agent') ?? '')
});
