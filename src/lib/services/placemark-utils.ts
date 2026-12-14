import { loggedInUser } from "#lib/runes.svelte.js";
import { placemarkService } from "#lib/services/placemark-service.js";
import type { Trail } from "#lib/types/placemark-types.js";
import type LeafletMap from "#lib/ui/LeafletMap.svelte";

export async function refreshTrailMap(map: LeafletMap, groupByCategory = false) {
  if (!loggedInUser.token) await placemarkService.restoreSession();
  const trails = await placemarkService.getTrails(loggedInUser.token);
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
