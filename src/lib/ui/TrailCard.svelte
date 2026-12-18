<script lang="ts">
  import type { Trail } from "#lib/types/placemark-types.js";

  let { trail }: { trail: Trail } = $props();
</script>

<article class="card is-flex is-flex-direction-column" style="height: 100%">
  <div class="card-image">
    {#if trail.img?.[0]}
      <figure class="trail-card-image">
        <img
          src={trail.img[0].url}
          alt={`${trail.name} trail`}
          width="640"
          height="360"
          loading="lazy"
        />
      </figure>
    {:else}
      <div
        class="trail-card-image has-background-light is-flex is-align-items-center is-justify-content-center"
      >
        <span class="icon is-large has-text-grey-light" aria-hidden="true">
          <i class="fas fa-mountain fa-3x"></i>
        </span>
        <span class="is-sr-only">No trail image available</span>
      </div>
    {/if}
  </div>

  <div class="card-content is-flex is-flex-direction-column is-flex-grow-1">
    <h2 class="title is-5 mb-2">
      <a href={`/trails/${trail._id}`}>{trail.name}</a>
    </h2>

    <p class="has-text-grey mb-4">
      <span class="icon is-small" aria-hidden="true">
        <i class="fas fa-map-marker-alt"></i>
      </span>
      <span>{trail.location}</span>
    </p>

    <div class="tags">
      <span class="tag is-link is-light">{trail.category}</span>
      <span class="tag is-info is-light">{trail.format}</span>
      <span class="tag is-warning is-light">{trail.difficulty}</span>
    </div>

    <div class="level is-mobile mt-auto pt-4 mb-0">
      <div class="level-item has-text-centered">
        <div>
          <p class="heading">Distance</p>
          <p class="title is-6">{trail.distance}</p>
        </div>
      </div>

      <div class="level-item has-text-centered">
        <div>
          <p class="heading">Duration</p>
          <p class="title is-6">{trail.duration}</p>
        </div>
      </div>
    </div>
  </div>

  <footer class="card-footer">
    <a class="card-footer-item" href={`/trails/${trail._id}`}>
      View trail
      <span class="icon is-small ml-1" aria-hidden="true">
        <i class="fas fa-arrow-right"></i>
      </span>
    </a>
  </footer>
</article>

<style>
  .trail-card-image {
    height: 256px;
    overflow: hidden;
  }

  .trail-card-image img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
</style>
