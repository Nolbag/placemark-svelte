<script lang="ts">
  import { page } from "$app/state";
  import { onMount } from "svelte";
  import Card from "#lib/ui/Card.svelte";
  import { loggedInUser, subTitle } from "#lib/runes.svelte.js";
  import { placemarkService } from "#lib/services/placemark-service.js";
  import TrailForm from "../TrailForm.svelte";
  import type { Trail, TrailCategory } from "#lib/types/placemark-types.js";
  import { goto } from "$app/navigation";

  let trail = $state<Trail | null>(null);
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

  onMount(async () => {
    if (!loggedInUser.token) await placemarkService.restoreSession();

    const id = page.params.id;

    if (id) {
      trail = await placemarkService.getTrail(id, loggedInUser.token);
    }
  });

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

  async function uploadImage() {
    const id = trail?._id;
    const selectedImages = imageFiles ? Array.from(imageFiles) : [];

    if (!id || !loggedInUser.token || selectedImages.length === 0) {
      message = "Please choose at least one image";
      return;
    }

    imageBusy = true;
    let uploadedCount = 0;

    for (const image of selectedImages) {
      const updatedTrail = await placemarkService.uploadTrailImage(id, image, loggedInUser.token);

      if (!updatedTrail) break;

      trail = updatedTrail;
      uploadedCount += 1;
    }

    imageFiles = null;
    message =
      uploadedCount === selectedImages.length
        ? `${uploadedCount} image(s) uploaded`
        : "Some images could not be uploaded";
    imageBusy = false;
  }

  async function deleteImage(publicId: string) {
    const id = trail?._id;

    if (!id || !loggedInUser.token) return;
    if (!confirm("Are you sure you want to delete this image?")) return;

    imageBusy = true;
    const success = await placemarkService.deleteTrailImage(id, publicId, loggedInUser.token);

    if (success && trail) {
      trail = {
        ...trail,
        img: (trail.img ?? []).filter((image) => image.publicId !== publicId)
      };
      message = "Image deleted";
    } else {
      message = "Image could not be deleted";
    }

    imageBusy = false;
  }
</script>

<Card title={trail?.name ?? "Trail Details"}>
  {#if trail}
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
        userid={trail.userid}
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
      {#if trail.img?.length}
        <div class="columns is-multiline mb-4">
          {#each trail.img as image (image.publicId)}
            <div class="column is-one-third">
              <figure class="image">
                <img src={image.url} alt={`${trail.name} trail image`} />
              </figure>

              {#if loggedInUser.token}
                <button
                  class="button is-danger is-light mt-2"
                  onclick={() => deleteImage(image.publicId)}
                  disabled={imageBusy}
                >
                  Delete Image
                </button>
              {/if}
            </div>
          {/each}
        </div>
      {/if}

      {#if loggedInUser.token}
        <div class="field">
          <label class="label" for="trail-image">Trail images</label>
          <input
            id="trail-image"
            type="file"
            accept="image/png, image/jpeg"
            multiple
            bind:files={imageFiles}
          />

          <button
            class="button is-info mt-3"
            onclick={uploadImage}
            disabled={imageBusy || !imageFiles?.length}
          >
            Upload Images
          </button>
        </div>
      {/if}

      <div class="buttons mt-4">
        <button onclick={startEditing} class="button is-link"> Edit Trail </button>

        <button onclick={deleteTrail} class="button is-danger is-light"> Delete Trail </button>
      </div>

      {#if message}
        <p class="mt-4">{message}</p>
      {/if}
    {/if}
  {:else}
    <p>Trail not found.</p>
  {/if}
</Card>
