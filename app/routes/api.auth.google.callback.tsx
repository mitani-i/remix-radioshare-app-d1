// app/routes/auth/google/callback.tsx

import { type LoaderFunctionArgs, redirect } from "@remix-run/cloudflare";
import { createGoogleAuthenticator } from "~/features/Auth/services/auth.server";
import { setToastInSession } from "~/features/Notification/functions/setToastInSession.server";

export const loader = async ({ request, context }: LoaderFunctionArgs) => {
	const userId = await createGoogleAuthenticator(context).authenticate(
		"google",
		request,
		{
			context: context,
		},
	);

	if (!userId) {
		return redirect("/");
	}

	const headers = await setToastInSession(
		request,
		context,
		"UserLogin",
		userId,
	);

	return redirect("/highlights/all", {
		headers,
	});
};
