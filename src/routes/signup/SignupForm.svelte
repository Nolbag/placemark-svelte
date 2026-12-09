<script lang="ts">
  import { goto } from "$app/navigation";
  import Message from "#lib/ui/Message.svelte";
  import UserCredentials from "#lib/ui/UserCredentials.svelte";
  import { placemarkService } from "#lib/services/placemark-service.js";
  import UserDetails from "#lib/ui/UserDetails.svelte";

  let firstName = $state("");
  let lastName = $state("");
  let email = $state("");
  let password = $state("");
  let message = $state("");

  async function signup() {
    const user = {
      firstName,
      lastName,
      email,
      password
    };

    const success = await placemarkService.signup(user);

    if (!success) {
      message = "Error Trying to sign up";
      return;
    }

    const session = await placemarkService.login(email, password);

    if (session) {
      goto("/trails");
    } else {
      message = "Account created, login failed";
    }
  }
</script>

<div class="box">
  {#if message}
    <Message {message} />
  {/if}
  <UserDetails bind:firstName bind:lastName />
  <UserCredentials bind:email bind:password />
  <button onclick={() => signup()} class="button is-success is-fullwidth">Sign Up</button>
  <p class="has-text-centered">
    Already have an account? <a href="/login" data-cy="login-redirect">Login Here</a>
  </p>
</div>
