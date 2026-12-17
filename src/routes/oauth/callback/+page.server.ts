import { dev } from "$app/env";
import { GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, GITHUB_REDIRECT_URI } from "$app/env/private";
import { userStore } from "#lib/models/mongo/user-store.js";
import { redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

type GitHubProfile = {
  login: string;
  name: string | null;
  email: string | null;
};

type GitHubEmail = {
  email: string;
  primary: boolean;
  verified: boolean;
};

export const load: PageServerLoad = async ({ cookies, fetch, url }) => {
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const savedState = cookies.get("github-oauth-state");

  cookies.delete("github-oauth-state", { path: "/" });

  if (!code || !state || !savedState || state !== savedState) {
    redirect(303, "/login");
  }

  const tokenResponse = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      client_id: GITHUB_CLIENT_ID,
      client_secret: GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: GITHUB_REDIRECT_URI
    })
  });

  if (!tokenResponse.ok) {
    redirect(303, "/login");
  }

  const tokenData = (await tokenResponse.json()) as {
    access_token?: string;
  };

  if (!tokenData.access_token) {
    redirect(303, "/login");
  }

  const githubHeaders = {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${tokenData.access_token}`,
    "User-Agent": "Placemark"
  };

  const profileResponse = await fetch("https://api.github.com/user", {
    headers: githubHeaders
  });

  const emailResponse = await fetch("https://api.github.com/user/emails", {
    headers: githubHeaders
  });

  if (!profileResponse.ok || !emailResponse.ok) {
    redirect(303, "/login");
  }

  const profile = (await profileResponse.json()) as GitHubProfile;
  const emails = (await emailResponse.json()) as GitHubEmail[];

  const email =
    profile.email ??
    emails.find((githubEmail) => githubEmail.primary && githubEmail.verified)?.email;

  if (!email) {
    redirect(303, "/login");
  }

  const displayName = profile.name ?? profile.login;
  const nameParts = displayName.trim().split(/\s+/);
  const firstName = nameParts.shift() ?? profile.login;
  const lastName = nameParts.join(" ") || profile.login;

  let user = await userStore.findBy(email);

  if (!user) {
    user = await userStore.add({
      firstName,
      lastName,
      email,
      password: ""
    });
  }

  if (!user?._id) {
    redirect(303, "/login");
  }

  cookies.set(
    "placemark-user",
    JSON.stringify({
      name: `${user.firstName} ${user.lastName}`,
      email: user.email,
      token: user._id.toString(),
      _id: user._id.toString()
    }),
    {
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      secure: !dev,
      maxAge: 60 * 60 * 24 * 7
    }
  );

  redirect(303, "/trails");
};
