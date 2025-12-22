<script lang="ts">
	import { onNavigate } from '$app/navigation';
	import { resolve } from '$app/paths';

	let { children } = $props();

	onNavigate((navigation) => {
		if (!document.startViewTransition) return;

		if (
			navigation.from?.route.id === '/form' &&
			navigation.to?.route.id === '/' &&
			navigation.type === 'goto'
		) {
			return new Promise((resolve) => {
				document.startViewTransition(async () => {
					resolve();
					await navigation.complete;
				});
			});
		} else {
			return new Promise(async (resolve) => {
				resolve();
				await navigation.complete;
			});
		}
	});
</script>

<header>
	<nav>
		<ul>
			<li><a href={resolve('/')}>Home</a></li>
			<li><a href={resolve('/form')}>Form</a></li>
		</ul>
	</nav>
</header>
<main>
	{@render children()}
</main>

<style>
	header {
		position: sticky;
		top: 0;
		background-color: #fff;
		padding: 0.5rem 1rem;
		border-bottom: 1px solid #e0e0e0;
	}
	nav {
		display: flex;
		justify-content: center;
		gap: 1rem;
	}
	ul {
		display: flex;
		gap: 1rem;
		list-style: '';
		padding: 0;
	}
	li {
		padding: 0;
		margin: 0;
	}
</style>
