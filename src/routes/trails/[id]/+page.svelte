<script lang="ts">
  import { page } from "$app/state";
  import { onMount } from "svelte";
  import Card from "#lib/ui/Card.svelte";
  import { loggedInUser, subTitle } from "#lib/runes.svelte.js";
  import { placemarkService } from "#lib/services/placemark-service.js";
  import type { Trail } from "#lib/types/placemark-types.js";

  let trail = $state<Trail | null>(null);

  subTitle.text = "Trail Details";

  onMount(async () => {
    if (!loggedInUser.token) await placemarkService.restoreSession();

    const id = page.params.id;

    if (id) {
      trail = await placemarkService.getTrail(id, loggedInUser.token);
    }
  });
</script>

<Card title={trail?.name ?? "Trail Details"}>
  {#if trail}
    <p><strong>Category:</strong> {trail.category}</p>
    <p><strong>Format:</strong> {trail.format}</p>
    <p><strong>Difficulty:</strong> {trail.difficulty}</p>
    <p><strong>Location:</strong> {trail.location}</p>
    <p><strong>Distance:</strong> {trail.distance}</p>
    <p><strong>Duration:</strong> {trail.duration}</p>
    <p><strong>Latitude:</strong> {trail.latitude}</p>
    <p><strong>Longitude:</strong> {trail.longitude}</p>
  {:else}
    <p>Trail not found.</p>
  {/if}
</Card>
