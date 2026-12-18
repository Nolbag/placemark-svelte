import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
  MONGO_URL: { static: false },
  cloudinary_name: { static: false },
  cloudinary_key: { static: false },
  cloudinary_secret: { static: false },
  GITHUB_CLIENT_ID: { static: false },
  GITHUB_CLIENT_SECRET: { static: false },
  GITHUB_REDIRECT_URI: { static: false }
});
