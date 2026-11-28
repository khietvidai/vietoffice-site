import { env } from "cloudflare:workers";

export const NOINDEX_DIRECTIVE =
	"noindex, nofollow, noarchive, nosnippet, noimageindex";

export function isSiteNoIndex(
	runtimeEnv?: Record<string, unknown> | null,
): boolean {
	const source =
		runtimeEnv ?? (env as unknown as Record<string, unknown> | undefined);
	const raw = source?.SITE_NOINDEX;
	if (typeof raw === "string") {
		return raw.trim().toLowerCase() !== "false";
	}
	if (typeof raw === "boolean") {
		return raw;
	}
	return true;
}
