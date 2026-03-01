export interface Env {
  FLAGS: R2Bucket;
}

function getCountry(request: Request): string {
  // @ts-ignore
  return (request.cf?.country || "XX").toString().toUpperCase();
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;

    const email =
      request.headers.get("cf-access-authenticated-user-email") ||
      "unknown@example.com";

    if (path === "/secure" || path === "/secure/") {
      const country = getCountry(request);
      const ts = new Date().toISOString();
      const body = `<!doctype html>
<html><body>
<p>${email} authenticated at ${ts} from <a href="/secure/${country}">${country}</a></p>
</body></html>`;
      return new Response(body, {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }

    const match = path.match(/^\/secure\/([A-Za-z]{2})$/);
    if (match) {
      const country = match[1].toUpperCase();
      const key = `flags/${country}.svg`;

      const obj = await env.FLAGS.get(key);
      if (!obj) return new Response("Not found", { status: 404 });

      const headers = new Headers();
      obj.writeHttpMetadata(headers);
      headers.set("content-type", "image/svg+xml");
      headers.set("cache-control", "private, max-age=300");

      return new Response(obj.body, { headers });
    }

    return new Response("Not found", { status: 404 });
  },
};
