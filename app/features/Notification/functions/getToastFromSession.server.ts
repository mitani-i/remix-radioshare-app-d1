import type { AppLoadContext } from "@remix-run/cloudflare";
import { getSessionStorage } from "~/features/Auth/session.server";
import { FLASH_COOKIE_NAME_AS_TOAST } from "../consts/flashCookieNameAsToast";
import type { NotificationFlagType } from "../hooks/useToastNotifications";

export const getToastFromSession = async (
	request: Request,
	context: AppLoadContext,
) => {
	const session = await getSessionStorage(context).getSession(
		request.headers.get("cookie"),
	);
	const toastMessage: NotificationFlagType | null =
		session.get(FLASH_COOKIE_NAME_AS_TOAST) ?? null;
	return {
		toastMessage,
		session,
	};
};
