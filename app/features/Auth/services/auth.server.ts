import type { AppLoadContext } from "@remix-run/cloudflare";
import { Authenticator } from "remix-auth";
import { FormStrategy } from "remix-auth-form";
import { GoogleStrategy } from "remix-auth-google";
import { createUserWithoutPassoword } from "../apis/createUserWithoutPassword";
import { getUserIdByEmail } from "../apis/getUserIdByEmail";
import { signIn } from "../apis/signIn";
import { getSessionStorage } from "../session.server";

const formStrategy = new FormStrategy(async ({ form, context }) => {
	const email = form.get("email");
	const password = form.get("password");
	const userId = await signIn(
		String(email),
		String(password),
		context as AppLoadContext,
	);
	return userId;
});

export function createAuthenticator(context: AppLoadContext) {
	const authenticator = new Authenticator<string>(getSessionStorage(context));
	authenticator.use(formStrategy, "user-signin");
	return authenticator;
}

export function createGoogleAuthenticator(context: AppLoadContext) {
	const { GOOGLE_CLIENT_SECRET, VITE_GOOGLE_CLIENT_ID, VITE_CLIENT_URL } =
		context.cloudflare.env;

	if (!GOOGLE_CLIENT_SECRET || !VITE_GOOGLE_CLIENT_ID || !VITE_CLIENT_URL) {
		throw new Response("Google login is unavailable.", { status: 503 });
	}

	const googleAuthenticator = createAuthenticator(context);
	const googleStrategy = new GoogleStrategy(
		{
			clientID: VITE_GOOGLE_CLIENT_ID,
			clientSecret: GOOGLE_CLIENT_SECRET,
			callbackURL: `${VITE_CLIENT_URL.replace(/\/$/, "")}/api/auth/google/callback`,
		},
		async ({ profile, context }) => {
			const userId = await getUserIdByEmail(
				profile.emails[0].value,
				context as AppLoadContext,
			);

			if (userId) {
				return userId;
			}

			const newUser = await createUserWithoutPassoword(
				profile,
				context as AppLoadContext,
			);

			return newUser?.id;
		},
	);

	googleAuthenticator.use(googleStrategy);
	return googleAuthenticator;
}
