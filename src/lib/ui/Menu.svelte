<script lang="ts">
  import { loggedInUser } from "#lib/runes.svelte.js";
</script>

<nav class="navbar is-full-width">
  <div class="container">
    <div class="navbar-brand">
      <a class="navbar-item" href="/trails">
        <span class="icon"><i class="fas fa-map-marker-alt"></i></span>
        <span><strong>Placemark</strong></span>
      </a>
    </div>

    <div id="navbarMenu" class="navbar-menu">
      <div class="navbar-end">
        <a class="navbar-item" href="/trails">Trails</a>
        <a class="navbar-item" href="/maps">Maps</a>
        <a class="navbar-item" href="/charts">Charts</a>
        <a class="navbar-item" href="/logout">Logout [{loggedInUser.name}]</a>
      </div>
    </div>
  </div>
</nav>
