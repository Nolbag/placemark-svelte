<script lang="ts">
  import Card from "#lib/ui/Card.svelte";
  import TrailCard from "#lib/ui/TrailCard.svelte";
  import TrailForm from "./TrailForm.svelte";
  import { currentTrails, subTitle } from "#lib/runes.svelte.js";
  import { refreshTrailState } from "#lib/services/placemark-utils.js";
  import type { PageProps } from "./$types";

  let { data }: PageProps = $props();

  // svelte-ignore state_referenced_locally
  refreshTrailState(data.trails);

  subTitle.text = "Trails";
</script>

<section class="section pt-0">
  <div class="columns is-vcentered mb-6">
    <div class="column">
      <h1 class="title is-2">Irish day walks</h1>
      <p class="subtitle is-5 mb-0">Find a trail that suits your day.</p>
    </div>

    <div class="column is-narrow">
      <a href="#add-trail" class="button is-link">
        <span class="icon" aria-hidden="true">
          <i class="fas fa-plus"></i>
        </span>
        <span>Add trail</span>
      </a>
    </div>
  </div>

  <h2 class="title is-4">Available trails</h2>

  {#if currentTrails.trails.length === 0}
    <div class="box">
      <p>No trails found. Add your first trail to get started.</p>
    </div>
  {:else}
    <div class="columns is-multiline">
      {#each currentTrails.trails as trail (trail._id)}
        <div class="column is-half-tablet is-one-third-desktop">
          <TrailCard {trail} />
        </div>
      {/each}
    </div>
  {/if}

  <div id="add-trail" class="mt-6">
    <Card title="Add Trail">
      <TrailForm />
    </Card>
  </div>
</section>
