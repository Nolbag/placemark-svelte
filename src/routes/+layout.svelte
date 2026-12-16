<script lang="ts">
  import Heading from "#lib/ui/Heading.svelte";
  import Menu from "#lib/ui/Menu.svelte";
  import type { LayoutProps } from "./$types";

  let { data, children }: LayoutProps = $props();
</script>

<div class="container">
  {#if data.session}
    <Menu name={data.session.name} />
    <Heading />
  {/if}
  {@render children()}
</div>
