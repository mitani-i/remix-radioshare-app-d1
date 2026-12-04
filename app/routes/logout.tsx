import type { ActionFunctionArgs } from "@remix-run/cloudflare";
import { createAuthenticator } from "~/features/Auth/services/auth.server";

export const action = async ({ request, context }: ActionFunctionArgs) => {
	await createAuthenticator(context).logout(request, {
		redirectTo: "/logout-callback",
	});
};
