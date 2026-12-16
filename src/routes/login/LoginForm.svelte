<script lang="ts">
  import { enhance } from "$app/forms";
  import Message from "#lib/ui/Message.svelte";
  import UserCredentials from "#lib/ui/UserCredentials.svelte";
  import { placemarkService } from "#lib/services/placemark-service.js";

  let { message = "" } = $props();
</script>

<div class="box">
  {#if message}
    <Message {message} />
  {/if}

  <form method="POST" action="?/login" use:enhance>
    <UserCredentials />
    <button class="button is-success is-fullwidth">Log In</button>
    <a href={`${placemarkService.baseUrl}/auth/github`} class="button is-dark is-fullwidth mt-3">
      Continue with GitHub
    </a>
  </form>
</div>
