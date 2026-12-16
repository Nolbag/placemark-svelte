import { placemarkService } from "#lib/services/placemark-service.js";
import { redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ parent }) => {
  const { session } = await parent();

  if (!session) redirect(303, "/");

  return {
    trails: await placemarkService.getTrails(session.token)
  };
};
