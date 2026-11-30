<script lang="ts">
  import { goto } from "$app/navigation";
  import { donationService } from "#lib/services/donation-service.js";

  donationService.clearSession();
  goto("/");
</script>
