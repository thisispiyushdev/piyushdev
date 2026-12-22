import { sendContact, type MailEnv } from "../../src/lib/contact";

export function onRequestPost({ request, env }: { request: Request; env: MailEnv }) {
  return sendContact(request, env);
}
