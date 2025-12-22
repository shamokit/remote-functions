let posts = $state([
	{
		id: crypto.randomUUID(),
		title: 'Post 1',
	},
	{
		id: crypto.randomUUID(),
		title: 'Post 2',
	},
]);

export const addPost = (post: {
	id: ReturnType<typeof crypto.randomUUID>;
	title: string;
}) => {
	posts = [post, ...posts];
};

export const getPosts = () => posts;
