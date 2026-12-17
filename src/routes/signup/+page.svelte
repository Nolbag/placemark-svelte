<script lang="ts">
  import SignupForm from "./SignupForm.svelte";
  import type { PageProps } from "./$types";

  let { form }: PageProps = $props();
</script>

<section class="hero is-fullheight is-default is-bold">
  <div class="hero-head"></div>
  <div class="hero-body">
    <div class="container">
      <div class="columns is-vcentered">
        <div class="column is-5">
          <h1 class="title has-text-centered">Signup to Placemark</h1>
          <SignupForm message={form?.message} />
        </div>
        <div class="column is-6 is-offset-1">
          <figure class="image is-4by3">
            <img class="object-fit" src="/irish-walk.jpg" alt="walk" />
          </figure>
        </div>
      </div>
    </div>
  </div>
</section>
