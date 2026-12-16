<script lang="ts">
  import { enhance, type SubmitFunction } from "$app/forms";
  import type { PageProps } from "./$types";
  import Card from "#lib/ui/Card.svelte";
  import { subTitle } from "#lib/runes.svelte.js";
  import TrailForm from "../TrailForm.svelte";
  import type { Trail, TrailCategory } from "#lib/types/placemark-types.js";

  let { data }: PageProps = $props();
  let trail = $state<Trail | null>(null);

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
  <div class="columns is-variable is-4">
    <div class="column">
      <Card title={trail.name}>
        {#if editing}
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

          <div class="buttons mt-4">
            <button onclick={() => (editing = false)} class="button is-light"> Cancel </button>
          </div>
        {:else}
          <p><strong>Category:</strong> {trail.category}</p>
          <p><strong>Format:</strong> {trail.format}</p>
          <p><strong>Difficulty:</strong> {trail.difficulty}</p>
          <p><strong>Location:</strong> {trail.location}</p>
          <p><strong>Distance:</strong> {trail.distance}</p>
          <p><strong>Duration:</strong> {trail.duration}</p>
          <p><strong>Latitude:</strong> {trail.latitude}</p>
          <p><strong>Longitude:</strong> {trail.longitude}</p>

          <div class="buttons mt-4">
            <button onclick={startEditing} class="button is-link"> Edit Trail </button>

            <form method="POST" action="?/delete" onsubmit={confirmDelete}>
              <button type="submit" class="button is-danger is-light"> Delete Trail </button>
            </form>
          </div>
        {/if}
      </Card>
    </div>

    <div class="column">
      <Card title="Trail Images">
        {#if trail.img?.length}
          <div class="columns is-multiline mb-4">
            {#each trail.img as image (image.publicId)}
              <div class="column is-one-third">
                <figure class="image">
                  <img src={image.url} alt={`${trail.name} trail image`} />
                </figure>
                <form method="POST" action="?/deleteImage" use:enhance={handleDeleteImage}>
                  <input type="hidden" name="publicId" value={image.publicId} />

                  <button type="submit" class="button is-danger is-light mt-2" disabled={imageBusy}>
                    Delete Image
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
                  <span class="file-icon"><i class="fas fa-upload"></i></span>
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

          <button type="submit" class="button is-info" disabled={imageBusy || !imageFiles?.length}>
            Upload Images
          </button>
        </form>

        {#if message}
          <p class="mt-4">{message}</p>
        {/if}
      </Card>
    </div>
  </div>
{:else}
  <Card title="Trail Details">
    <p>Trail not found.</p>
  </Card>
{/if}
