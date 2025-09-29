import * as v from 'valibot';
import { query } from '$app/server';

export const getPosts = query(v.string(), async (a: string) => {
	const id = crypto.randomUUID();
	const posts = [
		{
			id: id,
			title: 'Post 1',
			content: 'Content 1',
		},
		{
			id: a,
			title: 'Post 2',
			content: 'Content 2',
		},
	];

	return posts;
});
