<script lang="ts">
	let { title, useViewTransition = true } = $props();
</script>

<article data-view-transition-name={useViewTransition && 'post'}>
	<h2>{title}</h2>
	<p>本文が入ります</p>
	<p>本文が入ります</p>
</article>

<style>
	[data-view-transition-name='post'] {
		view-transition-name: post;
	}
	article {
		background: #fff;
		padding: 1rem;
		box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
		border-radius: 0.5rem;
	}
</style>
