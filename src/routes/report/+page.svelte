<script lang="ts">
  import Card from "#lib/ui/Card.svelte";
  import DonationList from "#lib/ui/DonationList.svelte";
  import { subTitle } from "#lib/runes.svelte.js";

  subTitle.text = "Donations to date";
</script>

<Card title="Donations">
  <DonationList />
</Card>
