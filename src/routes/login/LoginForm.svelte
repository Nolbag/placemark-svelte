<script lang="ts">
  import { goto } from "$app/navigation";
  import { placemarkService } from "#lib/services/placemark-service.js";
  import Message from "#lib/ui/Message.svelte";
  import UserCredentials from "#lib/ui/UserCredentials.svelte";

  let email = $state("");
  let password = $state("");
  let message = $state("");

  async function login() {
    const session = await placemarkService.login(email, password);
    if (session) {
      goto("/trails");
    } else {
      email = "";
      password = "";
      message = "Invalid Credentials";
    }
  }
</script>

<div class="box">
  {#if message}
    <Message {message} />
  {/if}
  <UserCredentials bind:email bind:password />
  <button onclick={() => login()} class="button is-success is-fullwidth">Log In</button>
  <a href={`${placemarkService.baseUrl}/auth/github`} class="button is-dark is-fullwidth mt-3">
    Continue with GitHub
  </a>
</div>
