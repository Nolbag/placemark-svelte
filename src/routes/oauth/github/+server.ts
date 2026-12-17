import { dev } from "$app/env";
import { GITHUB_CLIENT_ID, GITHUB_REDIRECT_URI } from "$app/env/private";
import { redirect } from "@sveltejs/kit";
import { randomUUID } from "node:crypto";
import type { RequestHandler } from "./$types";

export const GET: RequestHandler = ({ cookies }) => {
  const state = randomUUID();

  cookies.set("github-oauth-state", state, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: !dev,
    maxAge: 60 * 10
  });

  const githubUrl = new URL("https://github.com/login/oauth/authorize");

  githubUrl.searchParams.set("client_id", GITHUB_CLIENT_ID);
  githubUrl.searchParams.set("redirect_uri", GITHUB_REDIRECT_URI);
  githubUrl.searchParams.set("scope", "user:email");
  githubUrl.searchParams.set("state", state);

  redirect(302, githubUrl.toString(), { external: true });
};
