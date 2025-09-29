<script lang="ts">
	import { getPosts } from '../lib/posts.remote';
	import GetPosts from './GetPosts.svelte';
	import NoWorkingGetPosts from './NoWorkingGetPosts.svelte';

	const posts = getPosts('a');
	const posts2 = getPosts('b');

	const postsInTemplate = await getPosts('a');
	const postsInTemplateWithDerived = $derived(await getPosts('a'));
</script>

<section>
	<h2>GetPosts</h2>
	<GetPosts>
		{#snippet children(posts)}
			{#each await posts as post}
				<p>{post.id}:{post.title}</p>
			{/each}
		{/snippet}
	</GetPosts>
</section>
<section>
	<h2>posts in template</h2>
	{#each postsInTemplate as post}
		<p>{post.id}:{post.title}</p>
	{/each}
</section>
<section>
	<h2>posts in template with derived</h2>
	{#each postsInTemplateWithDerived as post}
		<p>{post.id}:{post.title}</p>
	{/each}
</section>
<section>
	<h2>posts</h2>
	{#each await posts as post}
		<p>{post.id}:{post.title}</p>
	{/each}
	<button
		onclick={() => {
			posts.refresh();
		}}>refresh posts</button
	>
</section>
<section>
	<h2>NoWorkingGetPosts</h2>
	<NoWorkingGetPosts>
		{#snippet children(posts)}
			{#each posts as post}
				<p>{post.id}:{post.title}</p>
			{/each}
		{/snippet}
	</NoWorkingGetPosts>
	<button
		onclick={() => {
			posts.refresh();
		}}>refresh posts</button
	>
</section>
<section>
	<h2>posts2</h2>
	{#each await posts2 as post}
		<p>{post.id}:{post.title}</p>
	{/each}
	<button
		onclick={() => {
			posts2.refresh();
		}}>refresh posts2</button
	>
</section>

<style>
	h2 {
		font-size: 2rem;
	}
</style>
