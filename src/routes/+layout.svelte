<script lang="ts">
  import './layout.css';
  import favicon from '#lib/assets/favicon.svg';
  import type { LayoutProps } from './$types';
  import NavBar from '#lib/components/NavBar.svelte';

  let { children }: LayoutProps = $props();
</script>

<svelte:head>
  <title>SV Fintracker</title>
	<link rel="icon" href={favicon} />
</svelte:head>

<NavBar />
{@render children()}
