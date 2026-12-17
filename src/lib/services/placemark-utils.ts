import { currentTrails } from "#lib/runes.svelte.js";
import type { Trail } from "#lib/types/placemark-types.js";
import type LeafletMap from "#lib/ui/LeafletMap.svelte";

export function refreshTrailMap(map: LeafletMap, groupByCategory = false) {
  const trails = currentTrails.trails;
  trails.forEach((trail: Trail) => {
    const popup = `${trail.name}: ${trail.category} (${trail.difficulty})`;
    map.addMarker(
      trail.latitude,
      trail.longitude,
      popup,
      groupByCategory ? trail.category : undefined
    );
  });
  const lastTrail = trails[trails.length - 1];
  if (lastTrail) map.moveTo(lastTrail.latitude, lastTrail.longitude);
}

export function refreshTrailState(trails: Trail[]) {
  currentTrails.trails = trails;
}
