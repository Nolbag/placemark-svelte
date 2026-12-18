<script lang="ts">
  import { enhance, type SubmitFunction } from "$app/forms";
  import { onMount } from "svelte";
  import type { PageProps } from "./$types";
  import { subTitle } from "#lib/runes.svelte.js";
  import TrailForm from "../TrailForm.svelte";
  import LeafletMap from "#lib/ui/LeafletMap.svelte";
  import type { Trail, TrailCategory } from "#lib/types/placemark-types.js";

  let { data }: PageProps = $props();
  let trail = $state<Trail | null>(null);
  let trailMap = $state<LeafletMap | undefined>(undefined);
  // svelte-ignore state_referenced_locally
  trail = data.trail;
  let message = $state("");
  let editing = $state(false);
  let editName = $state("");
  let editCategory = $state<TrailCategory | "">("");
  let editFormat = $state("");
  let editDifficulty = $state<Trail["difficulty"] | "">("");
  let editLocation = $state("");
  let editLatitude = $state(0);
  let editLongitude = $state(0);
  let editDistance = $state(0);
  let editDuration = $state(0);
  let imageFiles = $state<FileList | null>(null);
  let imageBusy = $state(false);

  subTitle.text = "Trail Details";

  onMount(() => {
    void initialiseMap();
  });

  async function initialiseMap() {
    if (!trail || !trailMap) return;

    await trailMap.moveTo(trail.latitude, trail.longitude);
    await trailMap.addMarker(trail.latitude, trail.longitude, `${trail.name}: ${trail.location}`);
  }

  function startEditing() {
    if (!trail) return;

    editName = trail.name;
    editCategory = trail.category;
    editFormat = trail.format;
    editDifficulty = trail.difficulty;
    editLocation = trail.location;
    editLatitude = trail.latitude;
    editLongitude = trail.longitude;
    editDistance = trail.distance;
    editDuration = trail.duration;
    editing = true;
  }

  function trailUpdated(updatedTrail: Trail) {
    trail = updatedTrail;
    editing = false;
  }

  function confirmDelete(event: SubmitEvent) {
    if (!confirm("Are you sure you want to delete this trail?")) {
      event.preventDefault();
    }
  }

  const handleUpload: SubmitFunction = () => {
    return async ({ result }) => {
      if (result.type !== "success" || !result.data) {
        message = "Image upload failed";
        return;
      }

      const data = result.data as {
        trail: Trail;
        uploadedCount: number;
        complete: boolean;
      };

      trail = data.trail;
      imageFiles = null;
      message = data.complete
        ? `${data.uploadedCount} image(s) uploaded`
        : "Some images could not be uploaded";
    };
  };

  const handleDeleteImage: SubmitFunction = ({ cancel }) => {
    if (!confirm("Are you sure you want to delete this image?")) {
      cancel();
      return;
    }

    imageBusy = true;

    return async ({ result }) => {
      if (result.type !== "success" || !result.data) {
        message = "Image could not be deleted";
        imageBusy = false;
        return;
      }

      const data = result.data as { trail: Trail };

      trail = data.trail;
      message = "Image deleted";
      imageBusy = false;
    };
  };
</script>

{#if trail}
  <div class="mb-5">
    <a href="/trails">
      <span class="icon is-small" aria-hidden="true">
        <i class="fas fa-arrow-left"></i>
      </span>
      Back to trails
    </a>
  </div>

  <div class="columns is-vcentered mb-4">
    <div class="column">
      <h1 class="title is-2 mb-2">{trail.name}</h1>
      <p class="subtitle is-5 mb-0">
        <span class="icon is-small" aria-hidden="true">
          <i class="fas fa-map-marker-alt"></i>
        </span>
        {trail.location}
      </p>
    </div>

    <div class="column is-narrow">
      <div class="buttons">
        <button onclick={startEditing} class="button is-link">
          <span class="icon" aria-hidden="true">
            <i class="fas fa-edit"></i>
          </span>
          <span>Edit trail</span>
        </button>

        <form method="POST" action="?/delete" onsubmit={confirmDelete}>
          <button type="submit" class="button is-danger is-light">
            <span class="icon" aria-hidden="true">
              <i class="fas fa-trash"></i>
            </span>
            <span>Delete trail</span>
          </button>
        </form>
      </div>
    </div>
  </div>

  <div class="tags mb-5">
    <span class="tag is-link is-light">{trail.category}</span>
    <span class="tag is-info is-light">{trail.format}</span>
    <span class="tag is-warning is-light">{trail.difficulty}</span>
  </div>

  <div class="columns is-variable is-6">
    <div class="column is-half">
      {#if editing}
        <div class="box">
          <h2 class="title is-4">Edit trail</h2>

          <TrailForm
            bind:name={editName}
            bind:category={editCategory}
            bind:format={editFormat}
            bind:difficulty={editDifficulty}
            bind:location={editLocation}
            bind:latitude={editLatitude}
            bind:longitude={editLongitude}
            bind:distance={editDistance}
            bind:duration={editDuration}
            trailId={trail._id}
            trailEvent={trailUpdated}
          />

          <button type="button" onclick={() => (editing = false)} class="button is-light mt-4">
            Cancel
          </button>
        </div>
      {:else}
        <div class="box">
          <h2 class="title is-4">Trail information</h2>

          <dl>
            <div class="level is-mobile">
              <dt class="level-left has-text-weight-semibold">Category</dt>
              <dd class="level-right">{trail.category}</dd>
            </div>

            <div class="level is-mobile">
              <dt class="level-left has-text-weight-semibold">Format</dt>
              <dd class="level-right">{trail.format}</dd>
            </div>

            <div class="level is-mobile">
              <dt class="level-left has-text-weight-semibold">Difficulty</dt>
              <dd class="level-right">{trail.difficulty}</dd>
            </div>

            <div class="level is-mobile">
              <dt class="level-left has-text-weight-semibold">Distance</dt>
              <dd class="level-right">{trail.distance}</dd>
            </div>

            <div class="level is-mobile">
              <dt class="level-left has-text-weight-semibold">Duration</dt>
              <dd class="level-right">{trail.duration}</dd>
            </div>

            <div class="level is-mobile">
              <dt class="level-left has-text-weight-semibold">Coordinates</dt>
              <dd class="level-right">
                {trail.latitude}, {trail.longitude}
              </dd>
            </div>
          </dl>
        </div>
      {/if}

      <div class="box">
        <h2 class="title is-4">Location</h2>
        <p class="mb-4">{trail.location}</p>

        <LeafletMap height={35} mapId={`trail-map-${trail._id}`} bind:this={trailMap} />
      </div>
    </div>

    <div class="column">
      <div class="box">
        <h2 class="title is-4">Trail images</h2>

        {#if trail.img?.length}
          <div class="columns is-multiline mb-4">
            {#each trail.img as image (image.publicId)}
              <div class="column is-half">
                <figure class="image is-4by3 has-background-light">
                  <img
                    class="trail-gallery-image"
                    src={image.url}
                    alt={`${trail.name} trail`}
                    width="640"
                    height="480"
                    loading="lazy"
                  />
                </figure>

                <form method="POST" action="?/deleteImage" use:enhance={handleDeleteImage}>
                  <input type="hidden" name="publicId" value={image.publicId} />

                  <button
                    type="submit"
                    class="button is-danger is-light is-fullwidth mt-2"
                    disabled={imageBusy}
                  >
                    Delete image
                  </button>
                </form>
              </div>
            {/each}
          </div>
        {/if}

        <form
          method="POST"
          action="?/uploadImage"
          enctype="multipart/form-data"
          use:enhance={handleUpload}
        >
          <div class="field">
            <label class="label" for="trail-image">Trail images</label>

            <div class="file has-name is-fullwidth">
              <label class="file-label">
                <input
                  class="file-input"
                  id="trail-image"
                  name="imagefile"
                  type="file"
                  accept="image/png, image/jpeg"
                  multiple
                  bind:files={imageFiles}
                />

                <span class="file-cta">
                  <span class="file-icon" aria-hidden="true">
                    <i class="fas fa-upload"></i>
                  </span>
                  <span class="file-label">Choose files…</span>
                </span>

                <span class="file-name">
                  {imageFiles?.length
                    ? `${imageFiles.length} file(s) selected`
                    : "No files selected"}
                </span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            class="button is-info is-fullwidth"
            disabled={imageBusy || !imageFiles?.length}
          >
            Upload images
          </button>
        </form>

        {#if message}
          <div class="notification is-info is-light mt-4" role="status" aria-live="polite">
            {message}
          </div>
        {/if}
      </div>
    </div>
  </div>
{:else}
  <div class="box">
    <p>Trail not found.</p>
  </div>
{/if}

<style>
  .trail-gallery-image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
</style>
