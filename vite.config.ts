import {
	vitePlugin as remix,
	cloudflareDevProxyVitePlugin as remixCloudflareDevProxy,
} from "@remix-run/dev";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
	// Only explicitly public environment variables may reach browser bundles.
	envPrefix: "PUBLIC_",
	plugins: [
		remixCloudflareDevProxy(),
		remix({
			// ignore tests
			ignoredRouteFiles: ["**/__*.*", "**/*.test.{js,jsx,ts,tsx}"],
		}),
		tsconfigPaths(),
	],
});
