<script lang="ts">
  import { page } from "$app/state";
  import { onMount } from "svelte";
  import Card from "#lib/ui/Card.svelte";
  import { loggedInUser, subTitle } from "#lib/runes.svelte.js";
  import { placemarkService } from "#lib/services/placemark-service.js";
  import type { Trail } from "#lib/types/placemark-types.js";
  import { goto } from "$app/navigation";

  let trail = $state<Trail | null>(null);
  let message = $state("");

  subTitle.text = "Trail Details";

  onMount(async () => {
    if (!loggedInUser.token) await placemarkService.restoreSession();

    const id = page.params.id;

    if (id) {
      trail = await placemarkService.getTrail(id, loggedInUser.token);
    }
  });

  async function deleteTrail() {
    const id = trail?._id;

    if (!id || !loggedInUser.token) return;
    if (!confirm("Are you sure you want to delete this trail?")) return;

    const success = await placemarkService.deleteTrail(id, loggedInUser.token);

    if (success) {
      goto("/trails");
    } else {
      message = "Trail could not be deleted";
    }
  }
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
    <button onclick={deleteTrail} class="button is-danger is-fullwidth"> Delete Trail </button>

    {#if message}
      <p class="mt-4">{message}</p>
    {/if}
  {:else}
    <p>Trail not found.</p>
  {/if}
</Card>
