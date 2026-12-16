import { placemarkService } from "#lib/services/placemark-service.js";
import { fail, redirect } from "@sveltejs/kit";
import type { Trail, TrailCategory, TrailDifficulty } from "#lib/types/placemark-types.js";
import type { Action, PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ parent }) => {
  const { session } = await parent();

  if (!session) redirect(303, "/");

  return {
    trails: await placemarkService.getTrails(session.token)
  };
};

const create: Action = async ({ request, cookies }) => {
  const cookieStr = cookies.get("placemark-user");

  if (!cookieStr) redirect(303, "/");

  const session = JSON.parse(cookieStr);
  const form = await request.formData();

  const name = form.get("name") as string;
  const category = form.get("category") as TrailCategory;
  const format = form.get("format") as string;
  const difficulty = form.get("difficulty") as TrailDifficulty;
  const location = form.get("location") as string;

  if (!name || !category || !format || !difficulty || !location) {
    return fail(400, { message: "Please complete all trail details" });
  }

  const trail: Trail = {
    name,
    category,
    format,
    difficulty,
    location,
    latitude: Number(form.get("latitude")),
    longitude: Number(form.get("longitude")),
    distance: Number(form.get("distance")),
    duration: Number(form.get("duration")),
    userid: session._id
  };

  const success = await placemarkService.createTrail(trail, session.token);

  if (!success) {
    return fail(400, { message: "Trail could not be created" });
  }

  return {
    trails: await placemarkService.getTrails(session.token)
  };
};

export const actions = { create };
