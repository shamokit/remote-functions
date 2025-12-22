<script lang="ts">
	import { createPost } from '$lib/posts.remote';
	import { getPosts } from '$lib/store.svelte';

	const posts = $derived(getPosts());
</script>

{#each posts as post, i}
	<article
		data-view-transition-name={i === 0 && createPost.result
			? 'post'
			: undefined}
	>
		<h2>{post.title}</h2>
		<p>本文が入ります</p>
		<p>本文が入ります</p>
	</article>
{/each}

<style>
	:global([data-view-transition-name='post']) {
		view-transition-name: post;
	}
</style>
