<script lang="ts">
	import Article from '$lib/Article.svelte';
	import { createPost } from '$lib/posts.remote';
	import { getPosts } from '$lib/store.svelte';

	const posts = $derived(getPosts());
</script>

<div class="posts">
	{#each posts as post, i}
		<Article
			title={post.title}
			useViewTransition={i === 0 && createPost.result ? true : false}
		/>
	{/each}
</div>

<style>
	.posts {
		display: grid;
		gap: 1rem;
	}
</style>
