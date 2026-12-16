<script lang="ts">
  import { subTitle } from "#lib/runes.svelte.js";
  import { refreshTrailMap, refreshTrailState } from "#lib/services/placemark-utils.js";
  import Card from "#lib/ui/Card.svelte";
  import LeafletMap from "#lib/ui/LeafletMap.svelte";
  import { onMount } from "svelte";
  import type { PageProps } from "./$types";

  subTitle.text = "Trail Map";
  let map: LeafletMap;
  let categoryMap: LeafletMap;
  let { data }: PageProps = $props();

  // svelte-ignore state_referenced_locally
  refreshTrailState(data.trails);

  onMount(() => {
    refreshTrailMap(map);
    refreshTrailMap(categoryMap, true);
  });
</script>

<div class="columns">
  <div class="column">
    <Card title="Trail Locations">
      <LeafletMap height={60} mapId="all-trails-map" bind:this={map} />
    </Card>
  </div>

  <div class="column">
    <Card title="Trails by Category">
      <LeafletMap height={60} mapId="category-trails-map" bind:this={categoryMap} />
    </Card>
  </div>
</div>
