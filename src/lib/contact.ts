const failure = (status: number) => Response.json({ ok: false }, { status });
let nextSend = 0;

export type MailEnv = {
  EMAILJS_SERVICE_ID?: string;
  EMAILJS_TEMPLATE_ID?: string;
  EMAILJS_PUBLIC_KEY?: string;
  EMAILJS_PRIVATE_KEY?: string;
};

export async function sendContact(request: Request, env: MailEnv) {
  const origin = request.headers.get("origin");
  // Next.js can normalize the loopback URL to localhost. Use the browser's
  // actual Host header, including its port, for the same-origin comparison.
  const host = request.headers.get("host") ?? new URL(request.url).host;
  const protocol = request.headers.get("x-forwarded-proto")?.split(",")[0].trim()
    ?? new URL(request.url).protocol.slice(0, -1);
  if (!["http", "https"].includes(protocol) || origin !== protocol + "://" + host)
    return failure(403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
    return failure(415);
  if (Number(request.headers.get("content-length")) > 32768) return failure(413);

  const input = await request.json().catch(() => null);
  const params: Record<string, string> = {};
  const limits = { user_name: 100, user_email: 254, subject: 160, message: 5000 };
  for (const [field, max] of Object.entries(limits)) {
    const value = input?.[field];
    if (typeof value !== "string" || !value.trim() || value.length > max ||
        (field !== "message" && /[\r\n]/.test(value))) return failure(400);
    params[field] = value.trim();
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(params.user_email)) return failure(400);

  const service_id = env.EMAILJS_SERVICE_ID;
  const template_id = env.EMAILJS_TEMPLATE_ID;
  const user_id = env.EMAILJS_PUBLIC_KEY;
  const accessToken = env.EMAILJS_PRIVATE_KEY;
  if (!service_id || !template_id || !user_id || !accessToken) return failure(503);
  if (Date.now() < nextSend) return failure(429);
  nextSend = Date.now() + 10000;
  try {
    const result = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ service_id, template_id, user_id, accessToken, template_params: params }),
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });
    if (result.ok) return Response.json({ ok: true });
    console.error("EmailJS rejected contact request", result.status);
    return failure(result.status === 429 ? 429 : 502);
  } catch {
    return failure(504);
  }
}
