import { githubCalendar } from "./src/lib/github";
import { sendContact, type MailEnv } from "./src/lib/contact";

type Env = MailEnv & { ASSETS: { fetch(request: Request): Promise<Response> } };

export default {
  async fetch(request: Request, env: Env) {
    const path = new URL(request.url).pathname;
    if (path === "/api/github" && request.method === "GET") return githubCalendar(request);
    // Serve the exact Search Console verification URL before clean-URL redirects.
    if (path === "/googlea041608545027eec.html" && ["GET", "HEAD"].includes(request.method)) {
      return new Response(request.method === "HEAD" ? null : "google-site-verification: googlea041608545027eec.html", {
        headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" },
      });
    }
    if (path !== "/api/contact") {
      return env.ASSETS.fetch(request);
    }
    if (request.method !== "POST") {
      return new Response("Method not allowed", {
        status: 405,
        headers: { Allow: "POST" },
      });
    }
    return sendContact(request, env);
  },
};
