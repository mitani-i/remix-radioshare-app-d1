import {
	type AppLoadContext,
	createCookieSessionStorage,
} from "@remix-run/cloudflare";

export function getSessionStorage(context: AppLoadContext) {
	const { SESSION_SECRET } = context.cloudflare.env;
	if (!SESSION_SECRET) {
		throw new Response("Session storage is unavailable.", { status: 503 });
	}

	return createCookieSessionStorage({
		cookie: {
			name: "auth_session",
			sameSite: "lax",
			path: "/",
			httpOnly: true,
			secrets: [SESSION_SECRET],
			secure: import.meta.env.PROD,
			maxAge: 60 * 60 * 24,
		},
	});
}
