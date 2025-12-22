<script lang="ts">
	import { goto } from '$app/navigation';
	import { createPost } from '$lib/posts.remote';
	import { addPost } from '$lib/store.svelte';

	const { title: titleField } = createPost.fields;
</script>

<form
	{...createPost.enhance(async ({ submit }) => {
		await submit();
		if (createPost.result) {
			addPost(createPost.result);
			goto('/');
		}
	})}
>
	<h1>Create Post</h1>
	<label for="title">Title</label>
	<input {...titleField.as('text')} id="title" />
	{#each titleField.issues() as issue}
		<p>{issue.message}</p>
	{/each}
	<button type="submit">Create</button>
</form>

{#if titleField.value()}
	<h2>Preview</h2>
	<article data-view-transition-name="post">
		<h3>{titleField.value()}</h3>
		<p>本文が入ります</p>
		<p>本文が入ります</p>
	</article>
{/if}
