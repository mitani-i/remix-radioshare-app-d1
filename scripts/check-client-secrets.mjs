import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const configuredSecrets = [
	process.env.GOOGLE_CLIENT_SECRET,
	process.env.VITE_GOOGLE_CLIENT_SECRET,
	process.env.VITE_SESSION_SECRET,
	process.env.SESSION_SECRET,
].filter(Boolean);
const googleSecretPattern = /GOCSPX-[A-Za-z0-9_-]{20,}/;
const clientTextPattern = /\.(?:[cm]?js|map|html|json)$/i;

async function assertNoSecrets(dir) {
	for (const entry of await readdir(dir, { withFileTypes: true })) {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) {
			await assertNoSecrets(path);
		} else if (clientTextPattern.test(entry.name)) {
			const contents = await readFile(path, "utf8");
			if (
				googleSecretPattern.test(contents) ||
				configuredSecrets.some((secret) => contents.includes(secret))
			) {
				throw new Error("Secret found in client build; do not deploy.");
			}
		}
	}
}

await assertNoSecrets("build/client");
