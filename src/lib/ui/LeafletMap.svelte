<script lang="ts">
  // import "leaflet/dist/leaflet.css";
  import { onMount } from "svelte";
  import type { Control, LayerGroup, Map as LeafletMap } from "leaflet";

  let { height = 80, mapId = "home-map-id" } = $props();
  let location = { lat: 53.2734, lng: -7.7783203 };
  let zoom = 8;
  let minZoom = 7;
  let activeLayer = "Terrain";

  let imap: LeafletMap;
  let baseLayers: Control.LayersObject = {};
  let layerControl: Control.Layers;
  let markerLayers: Record<string, LayerGroup> = {};
  let ready: Promise<void>;

  onMount(() => {
    ready = createMap();
  });

  async function createMap() {
    const leaflet = await import("leaflet");
    baseLayers = {
      Terrain: leaflet.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 17,
        attribution:
          'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, <a href="http://viewfinderpanoramas.org">SRTM</a> | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)'
      }),
      Satellite: leaflet.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
          attribution:
            "Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community"
        }
      )
    };
    const defaultLayer = baseLayers[activeLayer];
    imap = leaflet.map(mapId, {
      center: [location.lat, location.lng],
      zoom: zoom,
      minZoom: minZoom,
      layers: [defaultLayer]
    });
    layerControl = leaflet.control.layers(baseLayers, {}).addTo(imap);
  }

  export async function addMarker(
    lat: number,
    lng: number,
    popupText: string,
    layerName = "Trails"
  ) {
    await ready;
    const leaflet = await import("leaflet");

    let markerLayer = markerLayers[layerName];

    if (!markerLayer) {
      markerLayer = leaflet.layerGroup().addTo(imap);
      markerLayers[layerName] = markerLayer;
      layerControl.addOverlay(markerLayer, layerName);
    }

    const marker = leaflet.marker([lat, lng]).addTo(markerLayer);
    const popup = leaflet.popup({ autoClose: false, closeOnClick: false });
    popup.setContent(popupText);
    marker.bindPopup(popup);
  }

  export async function moveTo(lat: number, lng: number) {
    await ready;
    imap.flyTo({ lat: lat, lng: lng });
  }
</script>

<div id={mapId} class="box" style="height: {height}vh"></div>
