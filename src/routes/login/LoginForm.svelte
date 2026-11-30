<script lang="ts">
  import { goto } from "$app/navigation";
  import { donationService } from "#lib/services/donation-service.js";
  import Message from "#lib/ui/Message.svelte";
  import UserCredentials from "#lib/ui/UserCredentials.svelte";

  let email = $state("");
  let password = $state("");
  let message = $state("");

  async function login() {
    const session = await donationService.login(email, password);
    if (session) {
      goto("/donate");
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
</div>
