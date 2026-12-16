<script lang="ts">
  import { enhance, type SubmitFunction } from "$app/forms";
  import { refreshTrailState } from "#lib/services/placemark-utils.js";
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
    trailEvent?: (trail: Trail) => void;
  } = $props();

  let message = $state("");

  const handleCreate: SubmitFunction = () => {
    return async ({ result }) => {
      if (result.type !== "success" || !result.data) {
        message = "Trail could not be created";
        return;
      }

      const data = result.data as { trails: Trail[] };
      refreshTrailState(data.trails);
      message = "Trail created successfully";
    };
  };

  const handleUpdate: SubmitFunction = () => {
    return async ({ result }) => {
      if (result.type !== "success" || !result.data) {
        message = "Trail could not be updated";
        return;
      }

      const data = result.data as { trail: Trail };
      trailEvent?.(data.trail);
    };
  };
</script>

<form
  method="POST"
  action={trailId ? "?/update" : "?/create"}
  use:enhance={trailId ? handleUpdate : handleCreate}
>
  <div class="field">
    <label class="label" for="name">Name</label>
    <input class="input" id="name" name="name" bind:value={name} />
  </div>

  <div class="field">
    <label class="label" for="category">Category</label>
    <div class="select is-fullwidth">
      <select id="category" name="category" bind:value={category}>
        <option value="">Select category</option>
        {#each trailCategories as option (option)}
          <option value={option}>{option}</option>
        {/each}
      </select>
    </div>
  </div>

  <div class="field">
    <label class="label" for="format">Format</label>
    <input class="input" id="format" name="format" bind:value={format} />
  </div>

  <div class="field">
    <label class="label" for="difficulty">Difficulty</label>
    <div class="select is-fullwidth">
      <select id="difficulty" name="difficulty" bind:value={difficulty}>
        <option value="">Select difficulty</option>
        {#each trailDifficulties as option (option)}
          <option value={option}>{option}</option>
        {/each}
      </select>
    </div>
  </div>

  <div class="field">
    <label class="label" for="location">Location</label>
    <input class="input" id="location" name="location" bind:value={location} />
  </div>

  <div class="field">
    <label class="label" for="latitude">Latitude</label>
    <input
      class="input"
      id="latitude"
      name="latitude"
      type="number"
      step="any"
      bind:value={latitude}
    />
  </div>

  <div class="field">
    <label class="label" for="longitude">Longitude</label>
    <input
      class="input"
      id="longitude"
      name="longitude"
      type="number"
      step="any"
      bind:value={longitude}
    />
  </div>

  <div class="field">
    <label class="label" for="distance">Distance</label>
    <input
      class="input"
      id="distance"
      name="distance"
      type="number"
      step="any"
      bind:value={distance}
    />
  </div>

  <div class="field">
    <label class="label" for="duration">Duration</label>
    <input
      class="input"
      id="duration"
      name="duration"
      type="number"
      step="any"
      bind:value={duration}
    />
  </div>

  <button type="submit" class="button is-success" class:is-fullwidth={!trailId}>
    {trailId ? "Update Trail" : "Add Trail"}
  </button>
</form>

{#if message}
  <p class="mt-4">{message}</p>
{/if}
