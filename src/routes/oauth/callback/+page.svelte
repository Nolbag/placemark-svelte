<script lang="ts">
  import { goto } from "$app/navigation";
  import { onMount, tick } from "svelte";

  let githubForm: HTMLFormElement;
  let token = $state("");
  let name = $state("");
  let email = $state("");
  let _id = $state("");

  onMount(async () => {
    const params = new URLSearchParams(window.location.hash.slice(1));

    token = params.get("token") ?? "";
    name = params.get("name") ?? "";
    email = params.get("email") ?? "";
    _id = params.get("_id") ?? "";

    if (!token || !name || !email || !_id) {
      await goto("/login");
      return;
    }

    await tick();
    githubForm.requestSubmit();
  });
</script>

<form bind:this={githubForm} method="POST" action="?/github" hidden>
  <input type="hidden" name="token" value={token} />
  <input type="hidden" name="name" value={name} />
  <input type="hidden" name="email" value={email} />
  <input type="hidden" name="_id" value={_id} />
</form>

<p class="has-text-centered">Signing in with GitHub...</p>
