<script lang="ts">
  import { loggedInUser } from "#lib/runes.svelte.js";
  import { placemarkService } from "#lib/services/placemark-service.js";
  import { trailCategories, type Trail, type TrailCategory } from "#lib/types/placemark-types.js";

  let name = $state("");
  let category = $state<TrailCategory | "">("");
  let format = $state("");
  let difficulty = $state("");
  let location = $state("");
  let latitude = $state(0);
  let longitude = $state(0);
  let distance = $state(0);
  let duration = $state(0);
  let message = $state("");

  async function createTrail() {
    if (!name || !category || !format || !difficulty || !location) {
      message = "Please complete all trail details";
      return;
    }

    const trail: Trail = {
      name,
      category,
      format,
      difficulty,
      location,
      latitude,
      longitude,
      distance,
      duration,
      userid: loggedInUser._id
    };

    const success = await placemarkService.createTrail(trail, loggedInUser.token);
    message = success ? "Trail created successfully" : "Trail could not be created";
  }
</script>

<div class="field">
  <label class="label" for="name">Name</label>
  <input class="input" id="name" bind:value={name} />
</div>

<div class="field">
  <label class="label" for="category">Category</label>
  <div class="select is-fullwidth">
    <select id="category" bind:value={category}>
      <option value="">Select category</option>
      {#each trailCategories as option (option)}
        <option value={option}>{option}</option>
      {/each}
    </select>
  </div>
</div>

<div class="field">
  <label class="label" for="format">Format</label>
  <input class="input" id="format" bind:value={format} />
</div>

<div class="field">
  <label class="label" for="difficulty">Difficulty</label>
  <input class="input" id="difficulty" bind:value={difficulty} />
</div>

<div class="field">
  <label class="label" for="location">Location</label>
  <input class="input" id="location" bind:value={location} />
</div>

<div class="field">
  <label class="label" for="latitude">Latitude</label>
  <input class="input" id="latitude" type="number" bind:value={latitude} />
</div>

<div class="field">
  <label class="label" for="longitude">Longitude</label>
  <input class="input" id="longitude" type="number" bind:value={longitude} />
</div>

<div class="field">
  <label class="label" for="distance">Distance</label>
  <input class="input" id="distance" type="number" bind:value={distance} />
</div>

<div class="field">
  <label class="label" for="duration">Duration</label>
  <input class="input" id="duration" type="number" bind:value={duration} />
</div>

<button onclick={createTrail} class="button is-success is-fullwidth"> Add Trail </button>

{#if message}
  <p class="mt-4">{message}</p>
{/if}
