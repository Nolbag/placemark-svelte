import type { Trail } from "#lib/types/placemark-types.js";

export const subTitle = $state({ text: "" });

export const loggedInUser = $state({
  email: "",
  name: "",
  token: "",
  _id: ""
});

export const currentTrails = $state({
  trails: [] as Trail[]
});
