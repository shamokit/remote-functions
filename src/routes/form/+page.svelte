<script lang="ts">
	import { goto } from '$app/navigation';
	import Article from '$lib/Article.svelte';
	import { createPost } from '$lib/posts.remote';
	import { addPost } from '$lib/store.svelte';

	const { title: titleField } = createPost.fields;
	const issues = $derived(titleField.issues());
	let result = $derived(createPost.result);
</script>

<noscript>
	{#if result?.title}
		<a href="/">Back to Home</a>
	{/if}
</noscript>

<form
	{...createPost.enhance(async ({ submit }) => {
		await submit();
		if (result) {
			addPost(result);
			goto('/');
		}
	})}
>
	<h1>Create Post</h1>
	<label for="title">Title</label>
	<input
		{...titleField.as('text')}
		id="title"
		aria-describedby={issues
			? issues.map((_, i) => `title-error-${i}`).join(' ')
			: undefined}
	/>
	{#each issues as issue, i}
		<p id={`title-error-${i}`}>{issue.message}</p>
	{/each}
	<button type="submit">Create</button>
</form>

{#if titleField.value()}
	<Article title={titleField.value()} useViewTransition />
{/if}
