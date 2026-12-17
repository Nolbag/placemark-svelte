<script lang="ts">
  import { browser } from "$app/env";
  import { goto } from "$app/navigation";
  import { currentTrails } from "#lib/runes.svelte.js";

  currentTrails.trails = [];

  if (browser) {
    goto("/", { invalidateAll: true });
  }
</script>
