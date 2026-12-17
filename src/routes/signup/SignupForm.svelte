<script lang="ts">
  import { enhance } from "$app/forms";
  import Message from "#lib/ui/Message.svelte";
  import UserCredentials from "#lib/ui/UserCredentials.svelte";
  import UserDetails from "#lib/ui/UserDetails.svelte";

  let { message = "" } = $props();
</script>

<div class="box">
  {#if message}
    <Message {message} />
  {/if}

  <form method="POST" action="?/signup" use:enhance>
    <UserDetails />
    <UserCredentials />
    <button class="button is-success is-fullwidth">Sign Up</button>
  </form>

  <p class="has-text-centered">
    Already have an account? <a href="/login" data-cy="login-redirect">Login Here</a>
  </p>
</div>
