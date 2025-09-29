<script lang="ts">
	import type { Snippet } from 'svelte';
	import { getPosts } from '../lib/posts.remote';

	let { children }: { children: Snippet<[ReturnType<typeof getPosts>]> } =
		$props();
	const posts = getPosts('a');
</script>

{@render children(posts)}
