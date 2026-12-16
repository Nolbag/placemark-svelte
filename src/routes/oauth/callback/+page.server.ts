import { dev } from "$app/env";
import { redirect } from "@sveltejs/kit";
import type { Action } from "./$types";

const github: Action = async ({ request, cookies }) => {
  const form = await request.formData();
  const token = form.get("token");
  const name = form.get("name");
  const email = form.get("email");
  const _id = form.get("_id");

  if (
    typeof token !== "string" ||
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof _id !== "string" ||
    !token ||
    !name ||
    !email ||
    !_id
  ) {
    redirect(303, "/login");
  }

  cookies.set("placemark-user", JSON.stringify({ token, name, email, _id }), {
    path: "/",
    httpOnly: true,
    sameSite: "strict",
    secure: !dev,
    maxAge: 60 * 60 * 24 * 7
  });

  redirect(303, "/trails");
};

export const actions = { github };
