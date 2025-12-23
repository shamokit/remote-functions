import * as v from 'valibot';
import { form } from '$app/server';

export const createPost = form(
	v.object({
		title: v.pipe(v.string(), v.minLength(2)),
	}),
	async ({ title }) => {
		const id = crypto.randomUUID();

		return {
			id,
			title,
		};
	}
);
