<script lang="ts">
  import { subTitle } from "#lib/runes.svelte.js";
  import { refreshTrailMap } from "#lib/services/placemark-utils.js";
  import Card from "#lib/ui/Card.svelte";
  import LeafletMap from "#lib/ui/LeafletMap.svelte";
  import { onMount } from "svelte";

  subTitle.text = "Trail Map";
  let map: LeafletMap;

  onMount(async () => {
    await refreshTrailMap(map);
  });
</script>

<Card title="Trail Locations">
  <LeafletMap height={60} bind:this={map} />
</Card>
