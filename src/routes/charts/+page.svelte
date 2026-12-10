<script lang="ts">
  import { currentTrails, subTitle } from "#lib/runes.svelte.js";
  import Card from "#lib/ui/Card.svelte";
  import Chart from "svelte-frappe-charts";
  import { trailCategories, trailDifficulties } from "#lib/types/placemark-types.js";

  subTitle.text = "Trail Data";

  let trailsByCategory = $derived({
    labels: [...trailCategories],
    datasets: [
      {
        values: trailCategories.map(
          (category) => currentTrails.trails.filter((trail) => trail.category === category).length
        )
      }
    ]
  });

  let trailsByDifficulty = $derived({
    labels: [...trailDifficulties],
    datasets: [
      {
        values: trailDifficulties.map(
          (difficulty) =>
            currentTrails.trails.filter((trail) => trail.difficulty === difficulty).length
        )
      }
    ]
  });
</script>

<div class="columns">
  <div class="column">
    <Card title="Trails By Category">
      <Chart data={trailsByCategory} type="bar" />
    </Card>
  </div>

  <div class="column has-text-centered">
    <Card title="Trails By Difficulty">
      <Chart data={trailsByDifficulty} type="pie" />
    </Card>
  </div>
</div>
