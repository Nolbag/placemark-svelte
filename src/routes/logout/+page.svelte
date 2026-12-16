<script lang="ts">
  import { browser } from "$app/env";
  import { goto } from "$app/navigation";
  import { placemarkService } from "#lib/services/placemark-service.js";

  if (browser) {
    placemarkService.clearSession();
    goto("/", { invalidateAll: true });
  }
</script>
