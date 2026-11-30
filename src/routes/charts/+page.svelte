<script lang="ts">
  import { currentDataSets, subTitle } from "#lib/runes.svelte.js";
  import Card from "#lib/ui/Card.svelte";
  import Chart from "svelte-frappe-charts";

  subTitle.text = "Donations Data";
</script>

<div class="columns">
  <div class="column">
    <Card title="Donations By Method">
      <Chart data={currentDataSets.donationsByMethod} type="bar" />
    </Card>
  </div>
  <div class="column has-text-centered">
    <Card title="Donations By Candidate">
      <Chart data={currentDataSets.donationsByCandidate} type="pie" />
    </Card>
  </div>
</div>
