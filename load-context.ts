import type { PlatformProxy } from "wrangler";

// When using `wrangler.toml` to configure bindings,
// `wrangler types` will generate types for those bindings
// into the global `Env` interface.
// Need this empty interface so that typechecking passes
// even if no `wrangler.toml` exists.
// eslint-disable-next-line @typescript-eslint/no-empty-interface

type AuthBindings = {
	GOOGLE_CLIENT_SECRET?: string;
	SESSION_SECRET?: string;
	VITE_GOOGLE_CLIENT_ID?: string;
	VITE_CLIENT_URL?: string;
};

type Cloudflare = Omit<PlatformProxy<Env & AuthBindings>, "dispose">;

declare module "@remix-run/cloudflare" {
	interface AppLoadContext {
		cloudflare: Cloudflare;
	}
}
