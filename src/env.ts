import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
  MONGO_URL: { static: true },
  cloudinary_name: { static: true },
  cloudinary_key: { static: true },
  cloudinary_secret: { static: true },
  GITHUB_CLIENT_ID: { static: true },
  GITHUB_CLIENT_SECRET: { static: true },
  GITHUB_REDIRECT_URI: { static: true }
});
