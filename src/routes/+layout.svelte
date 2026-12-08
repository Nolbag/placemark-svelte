<script lang="ts">
  import type { LayoutProps } from "./$types";
  import { loggedInUser } from "#lib/runes.svelte.js";
  import { placemarkService } from "#lib/services/placemark-service.js";
  import Heading from "#lib/ui/Heading.svelte";
  import Menu from "#lib/ui/Menu.svelte";
  import { onMount } from "svelte";

  onMount(async () => {
    await placemarkService.restoreSession();
  });

  let { children }: LayoutProps = $props();
</script>

<div class="container">
  {#if loggedInUser.email}
    <Menu />
    <Heading />
  {/if}
  {@render children()}
</div>
