import { dev } from "$app/env";
import { placemarkService } from "#lib/services/placemark-service.js";
import { fail, redirect } from "@sveltejs/kit";
import type { Actions } from "./$types";

export const actions: Actions = {
  signup: async ({ request, cookies }) => {
    const form = await request.formData();

    const firstName = form.get("firstName") as string;
    const lastName = form.get("lastName") as string;
    const email = form.get("email") as string;
    const password = form.get("password") as string;

    if (!firstName || !lastName || !email || !password) {
      return fail(400, { message: "Please complete all details" });
    }

    const success = await placemarkService.signup({
      firstName,
      lastName,
      email,
      password
    });

    if (!success) {
      return fail(400, { message: "Error Trying to sign up" });
    }

    const session = await placemarkService.login(email, password);

    if (!session) {
      return fail(500, { message: "Account created, login failed" });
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
