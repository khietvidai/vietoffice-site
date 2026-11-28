import handler, {
	createScheduledHandler,
	EmDashRoom,
	EmDashRoomSite,
	PluginBridge,
} from "@emdash-cms/cloudflare/worker";
import { isSiteNoIndex, NOINDEX_DIRECTIVE } from "./utils/robots";

export { EmDashRoom, EmDashRoomSite, PluginBridge };

const SITEMAP_PATH_RE = /^\/sitemap(?:-[^/]+)?\.xml$/i;

export default {
	...handler,
	async fetch(request, env, ctx) {
		const noIndex = isSiteNoIndex(env as Record<string, unknown>);
		if (noIndex && (request.method === "GET" || request.method === "HEAD")) {
			const { pathname } = new URL(request.url);
			if (SITEMAP_PATH_RE.test(pathname)) {
				return new Response(null, {
					status: 404,
					headers: {
						"Content-Type": "text/plain; charset=utf-8",
						"X-Robots-Tag": NOINDEX_DIRECTIVE,
						"Cache-Control": "no-store",
					},
				});
			}
		}

		if (!handler.fetch) {
			throw new Error("The EmDash Cloudflare handler has no fetch");
		}
		const response = await handler.fetch(
			request as Parameters<NonNullable<typeof handler.fetch>>[0],
			env as Parameters<NonNullable<typeof handler.fetch>>[1],
			ctx,
		);
		if (!noIndex || response.status === 101 || response.webSocket) {
			return response;
		}

		const headers = new Headers(response.headers);
		headers.set("X-Robots-Tag", NOINDEX_DIRECTIVE);
		return new Response(response.body, {
			status: response.status,
			statusText: response.statusText,
			headers,
		});
	},
	scheduled: createScheduledHandler(),
} satisfies ExportedHandler;
