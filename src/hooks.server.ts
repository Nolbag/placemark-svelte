import { dbConnect } from "#lib/models/db.js";
import type { Handle } from "@sveltejs/kit/hooks";

await dbConnect();

export const handle: Handle = async ({ event, resolve }) => {
  const response = await resolve(event);
  return response;
};
