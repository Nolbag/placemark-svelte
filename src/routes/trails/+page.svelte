<script lang="ts">
  import Card from "#lib/ui/Card.svelte";
  import TrailForm from "./TrailForm.svelte";
  import { currentTrails, subTitle } from "#lib/runes.svelte.js";
  import { refreshTrailState } from "#lib/services/placemark-utils.js";
  import type { PageProps } from "./$types";

  let { data }: PageProps = $props();

  // svelte-ignore state_referenced_locally
  refreshTrailState(data.trails);

  subTitle.text = "Trails";
</script>

<div class="columns">
  <div class="column">
    <Card title="Add Trail">
      <TrailForm />
    </Card>
  </div>

  <div class="column">
    <Card title="Available Trails">
      {#if currentTrails.trails.length === 0}
        <p>No trails found.</p>
      {:else}
        <div class="table-container">
          <table class="table is-fullwidth">
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Format</th>
                <th>Difficulty</th>
                <th>Location</th>
                <th>Distance</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              {#each currentTrails.trails as trail (trail._id)}
                <tr>
                  <td>
                    <a href={`/trails/${trail._id}`}>{trail.name}</a>
                  </td>
                  <td>{trail.category}</td>
                  <td>{trail.format}</td>
                  <td>{trail.difficulty}</td>
                  <td>{trail.location}</td>
                  <td>{trail.distance}</td>
                  <td>{trail.duration}</td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      {/if}
    </Card>
  </div>
</div>
