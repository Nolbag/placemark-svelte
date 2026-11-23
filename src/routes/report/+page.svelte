<script lang="ts">
  import Card from "#lib/ui/Card.svelte";
  import DonationList from "#lib/ui/DonationList.svelte";
  import { loggedInUser, subTitle } from "#lib/runes.svelte.js";
  import { donationService } from "#lib/services/donation-service.js";
  import { onMount } from "svelte";
  import type { Donation } from "#lib/types/donation-types.js";

  subTitle.text = "Donations to date";

  let donations = $state<Donation[]>([]);
  onMount(async () => {
    donations = await donationService.getDonations(loggedInUser.token);
  });
</script>

<Card title="Donations">
  <DonationList {donations} />
</Card>
