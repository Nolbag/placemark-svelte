<script lang="ts">
  import type { LayoutProps } from "./$types";
  import { browser } from "$app/env";
  import { loggedInUser } from "#lib/runes.svelte.js";
  import Heading from "#lib/ui/Heading.svelte";
  import Menu from "#lib/ui/Menu.svelte";

  if (browser) {
    const savedLoggedInUser = localStorage.donation;
    if (savedLoggedInUser) {
      const session = JSON.parse(savedLoggedInUser);
      loggedInUser.email = session.email;
      loggedInUser.name = session.name;
      loggedInUser.token = session.token;
      loggedInUser._id = session._id;
    }
  }

  let { children }: LayoutProps = $props();
</script>

<div class="container">
  {#if loggedInUser.email}
    <Menu />
    <Heading />
  {/if}
  {@render children()}
</div>
