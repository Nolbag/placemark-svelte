<script lang="ts">
  import type { LayoutProps } from "./$types";
  import { loggedInUser } from "#lib/runes.svelte.js";
  import { donationService } from "#lib/services/donation-service.js";
  import Heading from "#lib/ui/Heading.svelte";
  import Menu from "#lib/ui/Menu.svelte";
  import { onMount } from "svelte";

  onMount(async () => {
    await donationService.restoreSession();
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
