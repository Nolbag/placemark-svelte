<script lang="ts">
  import { currentDataSets, subTitle } from "#lib/runes.svelte.js";
  import { refreshDonationMap } from "#lib/services/donation-utils.js";
  import type { Donation } from "#lib/types/donation-types.js";
  import Card from "#lib/ui/Card.svelte";
  import DonateForm from "./DonateForm.svelte";
  import DonationList from "#lib/ui/DonationList.svelte";
  import LeafletMap from "#lib/ui/LeafletMap.svelte";
  import Chart from "svelte-frappe-charts";
  import { onMount } from "svelte";

  subTitle.text = "Make a Donation";
  let map: LeafletMap;

  function donationMade(donation: Donation) {
    map.addMarker(donation.lat, donation.lng, "");
    map.moveTo(donation.lat, donation.lng);
  }

  onMount(async () => {
    await refreshDonationMap(map);
  });
</script>

<div class="columns">
  <div class="column">
    <Card title="Donation Locations">
      <LeafletMap height={50} bind:this={map} />
    </Card>
  </div>
  <div class="column">
    <Card title="Please Donate">
      <DonateForm donationEvent={donationMade} />
    </Card>
  </div>
</div>
<div class="columns">
  <div class="column">
    <Card title="Donations to Date">
      <Chart data={currentDataSets.donationsByCandidate} type="bar" />
    </Card>
  </div>
  <div class="column">
    <Card title="Donations">
      <DonationList />
    </Card>
  </div>
</div>
