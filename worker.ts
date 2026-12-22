import { sendContact, type MailEnv } from "./src/lib/contact";

type Env = MailEnv & { ASSETS: { fetch(request: Request): Promise<Response> } };

export default {
  async fetch(request: Request, env: Env) {
    if (new URL(request.url).pathname !== "/api/contact") {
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
