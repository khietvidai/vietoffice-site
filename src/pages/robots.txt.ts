import type { APIRoute } from "astro";
import { isSiteNoIndex, NOINDEX_DIRECTIVE } from "../utils/robots";

export const prerender = false;

export const GET: APIRoute = ({ url }) => {
	const noIndex = isSiteNoIndex();
	const body = noIndex
		? "User-agent: *\nDisallow: /\n"
		: [
				"User-agent: *",
				"Allow: /",
				"",
				"# Disallow admin and API routes",
				"Disallow: /_emdash/",
				"",
				`Sitemap: ${url.origin}/sitemap.xml`,
				"",
			].join("\n");

	const headers: Record<string, string> = {
		"Content-Type": "text/plain; charset=utf-8",
		"Cache-Control": noIndex
			? "no-cache, no-store, must-revalidate"
			: "public, max-age=3600",
	};
	if (noIndex) {
		headers["X-Robots-Tag"] = NOINDEX_DIRECTIVE;
	}

	return new Response(body, { status: 200, headers });
};
