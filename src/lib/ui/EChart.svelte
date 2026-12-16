<script lang="ts">
  import { onMount } from "svelte";
  import type { ECharts, EChartsOption } from "echarts";

  let {
    option,
    height = "320px"
  }: {
    option: EChartsOption;
    height?: string;
  } = $props();

  let container: HTMLDivElement;
  let chart = $state<ECharts | undefined>();

  onMount(() => {
    let disposed = false;
    let resize: (() => void) | undefined;

    import("echarts").then(({ init }) => {
      if (disposed) return;

      chart = init(container);
      chart.setOption(option);

      resize = () => chart?.resize();
      window.addEventListener("resize", resize);
    });

    return () => {
      disposed = true;

      if (resize) {
        window.removeEventListener("resize", resize);
      }

      chart?.dispose();
    };
  });

  $effect(() => {
    if (chart) {
      chart.setOption(option, true);
    }
  });
</script>

<div bind:this={container} style={`height: ${height}; width: 100%`}></div>
