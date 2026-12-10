<script lang="ts">
  import { loggedInUser } from "#lib/runes.svelte.js";
  import { placemarkService } from "#lib/services/placemark-service.js";
  import {
    trailCategories,
    trailDifficulties,
    type Trail,
    type TrailCategory,
    type TrailDifficulty
  } from "#lib/types/placemark-types.js";

  let {
    name = $bindable(""),
    category = $bindable(""),
    format = $bindable(""),
    difficulty = $bindable(""),
    location = $bindable(""),
    latitude = $bindable(0),
    longitude = $bindable(0),
    distance = $bindable(0),
    duration = $bindable(0),
    trailId,
    userid,
    trailEvent
  }: {
    name?: string;
    category?: TrailCategory | "";
    format?: string;
    difficulty?: TrailDifficulty | "";
    location?: string;
    latitude?: number;
    longitude?: number;
    distance?: number;
    duration?: number;
    trailId?: string;
    userid?: string;
    trailEvent?: (trail: Trail) => void;
  } = $props();

  let message = $state("");

  async function saveTrail() {
    const selectedCategory = category;

    if (!name || !selectedCategory || !format || !difficulty || !location) {
      message = "Please complete all trail details";
      return;
    }

    const savedTrail: Trail = {
      name,
      category: selectedCategory,
      format,
      difficulty,
      location,
      latitude,
      longitude,
      distance,
      duration,
      userid: userid ?? loggedInUser._id
    };

    if (trailId) {
      const success = await placemarkService.updateTrail(trailId, savedTrail, loggedInUser.token);

      if (success) {
        message = "Trail updated successfully";
        trailEvent?.({ ...savedTrail, _id: trailId });
      } else {
        message = "Trail could not be updated";
      }

      return;
    }

    const success = await placemarkService.createTrail(savedTrail, loggedInUser.token);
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
  <div class="select is-fullwidth">
    <select id="difficulty" bind:value={difficulty}>
      <option value="">Select difficulty</option>
      {#each trailDifficulties as option (option)}
        <option value={option}>{option}</option>
      {/each}
    </select>
  </div>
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

<button onclick={saveTrail} class="button is-success" class:is-fullwidth={!trailId}>
  {trailId ? "Update Trail" : "Add Trail"}
</button>

{#if message}
  <p class="mt-4">{message}</p>
{/if}
