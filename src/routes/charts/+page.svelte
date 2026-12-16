<script lang="ts">
  import type { EChartsOption } from "echarts";
  import { currentTrails, subTitle } from "#lib/runes.svelte.js";
  import { trailCategories, trailDifficulties } from "#lib/types/placemark-types.js";
  import Card from "#lib/ui/Card.svelte";
  import EChart from "#lib/ui/EChart.svelte";

  subTitle.text = "Trail Data";

  let trailsByCategory: EChartsOption = $derived({
    tooltip: { trigger: "axis" },
    xAxis: {
      type: "category",
      data: [...trailCategories]
    },
    yAxis: {
      type: "value",
      minInterval: 1
    },
    series: [
      {
        name: "Trails",
        type: "bar",
        data: trailCategories.map(
          (category) => currentTrails.trails.filter((trail) => trail.category === category).length
        )
      }
    ]
  });

  let trailsByDifficulty: EChartsOption = $derived({
    tooltip: { trigger: "item" },
    legend: { bottom: 0 },
    series: [
      {
        name: "Trails",
        type: "pie",
        radius: "60%",
        data: trailDifficulties.map((difficulty) => ({
          name: difficulty,
          value: currentTrails.trails.filter((trail) => trail.difficulty === difficulty).length
        }))
      }
    ]
  });
</script>

<div class="columns">
  <div class="column">
    <Card title="Trails By Category">
      <EChart option={trailsByCategory} />
    </Card>
  </div>

  <div class="column has-text-centered">
    <Card title="Trails By Difficulty">
      <EChart option={trailsByDifficulty} />
    </Card>
  </div>
</div>
