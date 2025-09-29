<script lang="ts">
	import type { Snippet } from 'svelte';
	import { getPosts } from '../lib/posts.remote';

	let {
		children,
	}: { children: Snippet<[Awaited<ReturnType<typeof getPosts>>]> } = $props();
	const posts = await getPosts('a');
</script>

{@render children(posts)}
