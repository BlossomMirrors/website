import { error } from '@sveltejs/kit';
import { hasPost } from '$lib/blog/posts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	if (!hasPost(params.slug)) error(404);
	return { slug: params.slug };
};
