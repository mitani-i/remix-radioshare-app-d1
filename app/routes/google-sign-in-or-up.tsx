import { type ActionFunctionArgs, redirect } from "@remix-run/cloudflare";
import { createGoogleAuthenticator } from "~/features/Auth/services/auth.server";

export async function action({ request, context }: ActionFunctionArgs) {
	await createGoogleAuthenticator(context).authenticate("google", request, {
		context: context,
	});

	return redirect("/highlights/all", {});
}
