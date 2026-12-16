import { dev } from "$app/env";
import { placemarkService } from "#lib/services/placemark-service.js";
import { fail, redirect } from "@sveltejs/kit";
import type { Actions } from "./$types";

export const actions: Actions = {
  login: async ({ request, cookies }) => {
    const form = await request.formData();
    const email = form.get("email") as string;
    const password = form.get("password") as string;

    if (!email || !password) {
      return fail(400, { message: "Please supply an email address and a password" });
    }
    const session = await placemarkService.login(email, password);
    if (!session) {
      return fail(401, { message: "Invalid Credentials" });
    }
    cookies.set("placemark-user", JSON.stringify({ ...session, email }), {
      path: "/",
      httpOnly: true,
      sameSite: "strict",
      secure: !dev,
      maxAge: 60 * 60 * 24 * 7
    });
    redirect(303, "/trails");
  }
};
