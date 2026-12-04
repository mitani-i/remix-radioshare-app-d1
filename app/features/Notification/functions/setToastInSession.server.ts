import type { AppLoadContext } from "@remix-run/cloudflare";
import { createAuthenticator } from "~/features/Auth/services/auth.server";
import { getSessionStorage } from "~/features/Auth/session.server";
import { FLASH_COOKIE_NAME_AS_TOAST } from "../consts/flashCookieNameAsToast";
import type { NotificationFlagType } from "../hooks/useToastNotifications";

export const setToastInSession = async (
	request: Request,
	context: AppLoadContext,
	notificationFlag: NotificationFlagType,
	userId?: string,
) => {
	const session = await getSessionStorage(context).getSession(
		request.headers.get("cookie"),
	);
	if (userId) {
		session.set(createAuthenticator(context).sessionKey, userId);
	}
	session.flash(FLASH_COOKIE_NAME_AS_TOAST, notificationFlag);
	const headers = new Headers({
		"Set-Cookie": await getSessionStorage(context).commitSession(session),
	});
	return headers;
};
