import type { Session } from "#lib/types/placemark-types.js";
import type { LayoutServerLoad } from "./$types";

export const load: LayoutServerLoad = ({ cookies }) => {
  const cookieStr = cookies.get("placemark-user");
  if (cookieStr) {
    return { session: JSON.parse(cookieStr) as Session };
  }
  return { session: null };
};
