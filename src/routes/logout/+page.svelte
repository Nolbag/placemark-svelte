<script lang="ts">
  import { goto } from "$app/navigation";
  import { loggedInUser } from "#lib/runes.svelte.js";

  loggedInUser.email = "";
  loggedInUser.name = "";
  loggedInUser.token = "";
  loggedInUser._id = "";
  localStorage.removeItem("donation");
  goto("/");
</script>
