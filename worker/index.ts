import { vietnameseAddress } from "../src/utils/language.ts";

type Env = { ASSETS: { fetch(request: Request): Promise<Response> } };

/** Serves the static site, after sending a Vietnamese reader to /vi/. */
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { cf } = request as Request & { cf?: { country?: string } };
    const address = vietnameseAddress(request, cf?.country);
    if (address) {
      const page = await env.ASSETS.fetch(
        new Request(address, { method: "HEAD" })
      );
      if (page.status === 200) {
        return new Response(null, {
          status: 302,
          headers: {
            location: address.href,
            "cache-control": "private, no-store",
          },
        });
      }
    }
    return env.ASSETS.fetch(request);
  },
};
