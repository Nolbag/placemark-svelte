<script lang="ts">
  import { goto } from "$app/navigation";
  import { placemarkService } from "#lib/services/placemark-service.js";

  placemarkService.clearSession();
  goto("/");
</script>
