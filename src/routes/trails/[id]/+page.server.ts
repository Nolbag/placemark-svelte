import { placemarkService } from "#lib/services/placemark-service.js";
import { error, fail, redirect } from "@sveltejs/kit";
import type { Trail, TrailCategory, TrailDifficulty } from "#lib/types/placemark-types.js";
import type { Action, PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ parent, params }) => {
  const { session } = await parent();

  if (!session) redirect(303, "/");

  const trail = await placemarkService.getTrail(params.id, session.token);

  if (!trail) error(404, "Trail not found");

  return { trail };
};

const updateTrail: Action = async ({ request, cookies, params }) => {
  const cookieStr = cookies.get("placemark-user");

  if (!cookieStr) redirect(303, "/");

  const session = JSON.parse(cookieStr);
  const existingTrail = await placemarkService.getTrail(params.id, session.token);

  if (!existingTrail) {
    return fail(404, { message: "Trail not found" });
  }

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
    userid: existingTrail.userid
  };

  const success = await placemarkService.updateTrail(params.id, trail, session.token);

  if (!success) {
    return fail(400, { message: "Trail could not be updated" });
  }

  const updatedTrail = await placemarkService.getTrail(params.id, session.token);

  if (!updatedTrail) {
    return fail(500, { message: "Updated trail could not be loaded" });
  }

  return { trail: updatedTrail };
};

const deleteTrail: Action = async ({ cookies, params }) => {
  const cookieStr = cookies.get("placemark-user");

  if (!cookieStr) redirect(303, "/");

  const session = JSON.parse(cookieStr);
  const success = await placemarkService.deleteTrail(params.id, session.token);

  if (!success) {
    return fail(400, { message: "Trail could not be deleted" });
  }

  redirect(303, "/trails");
};

const uploadImage: Action = async ({ request, cookies, params }) => {
  const cookieStr = cookies.get("placemark-user");

  if (!cookieStr) redirect(303, "/");

  const session = JSON.parse(cookieStr);
  const form = await request.formData();
  const images = form
    .getAll("imagefile")
    .filter((image): image is File => image instanceof File && image.size > 0);

  if (images.length === 0) {
    return fail(400, { message: "An image is required" });
  }

  let updatedTrail: Trail | null = null;
  let uploadedCount = 0;

  for (const image of images) {
    const uploadedTrail = await placemarkService.uploadTrailImage(params.id, image, session.token);

    if (!uploadedTrail) break;

    updatedTrail = uploadedTrail;
    uploadedCount += 1;
  }

  if (!updatedTrail) {
    return fail(400, { message: "Image upload failed" });
  }

  return {
    trail: updatedTrail,
    uploadedCount,
    complete: uploadedCount === images.length
  };
};

const deleteImage: Action = async ({ request, cookies, params }) => {
  const cookieStr = cookies.get("placemark-user");

  if (!cookieStr) redirect(303, "/");

  const session = JSON.parse(cookieStr);
  const form = await request.formData();
  const publicId = form.get("publicId");

  if (typeof publicId !== "string" || !publicId) {
    return fail(400, { message: "Image could not be deleted" });
  }

  const success = await placemarkService.deleteTrailImage(params.id, publicId, session.token);

  if (!success) {
    return fail(400, { message: "Image could not be deleted" });
  }

  const updatedTrail = await placemarkService.getTrail(params.id, session.token);

  if (!updatedTrail) {
    return fail(500, { message: "Updated trail could not be loaded" });
  }

  return { trail: updatedTrail };
};

export const actions = {
  update: updateTrail,
  delete: deleteTrail,
  uploadImage: uploadImage,
  deleteImage: deleteImage
};
