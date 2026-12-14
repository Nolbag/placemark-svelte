<script lang="ts">
  import { goto } from "$app/navigation";
  import { onMount } from "svelte";
  import { placemarkService } from "#lib/services/placemark-service.js";

  onMount(async () => {
    const params = new URLSearchParams(window.location.hash.slice(1));

    const token = params.get("token");
    const name = params.get("name");
    const email = params.get("email");
    const _id = params.get("_id");

    if (!token || !name || !email || !_id) {
      await goto("/login");
      return;
    }

    placemarkService.saveSession({ token, name, _id }, email);
    await placemarkService.refreshTrails();
    await goto("/trails");
  });
</script>

<p class="has-text-centered">Signing in with GitHub...</p>
