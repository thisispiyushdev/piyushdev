# Piyush's portfolio

Next.js renders the portfolio and four section pages. Cloudflare Workers serves the static export and routes POST /api/contact to worker.ts. Local Next.js development uses the same email handler.

## Local development

Use Node 22.20.0 and run `npm ci`, then `npm run dev`. For email, copy `.env.example` to `.env.local` and fill in the EmailJS settings. Never commit credentials or put them under public/ or a NEXT_PUBLIC_ variable.

## Deploy the piyushdev Worker

1. In Cloudflare Workers & Pages open **piyushdev → Settings → Build**. Connect this repository's main branch with the repository root as the root directory.
2. Leave the dashboard build command empty. Use `npx wrangler deploy` for the deploy command. Wrangler runs `npm run build:cloudflare` via wrangler.jsonc, then uploads the static assets and contact handler. No OpenNext command or self-service binding is needed.
3. Save and trigger a deployment from the latest commit. For local verification use `npx wrangler deploy --dry-run`.
4. Under Settings → Variables and Secrets add each of these as an encrypted production secret. Redeploy after saving.

| Name | Value |
| --- | --- |
| EMAILJS_SERVICE_ID | Connected email service ID |
| EMAILJS_TEMPLATE_ID | Contact template ID |
| EMAILJS_PUBLIC_KEY | Current EmailJS public key |
| EMAILJS_PRIVATE_KEY | Current EmailJS private key |

5. In EmailJS, allow server requests under Account → Security. Use a fixed recipient and the default From Email. Set From Name to `{{user_name}}`, Reply To to `{{user_email}}` and subject to `Portfolio inquiry — {{subject}}`. Paste [the template](templates/emailjs-contact.html) in the HTML editor. Rotate any previously exposed credentials.
6. Optionally set `NEXT_PUBLIC_WHATSAPP_NUMBER` as a public build variable with country code and digits only. When unset, the portfolio uses the public WhatsApp destination in ContactForm. A submission opens a draft with only the subject and message. The visitor must confirm in WhatsApp.
7. Visit the assigned workers.dev URL, refresh /projects and test the contact form. A 503 indicates missing secrets. If the Function logs an EmailJS 403, verify server API access and the key pair. An EmailJS success response indicates acceptance, not guaranteed inbox delivery.
8. To connect a domain, add it in the Worker's Settings → Domains & Routes and follow the DNS instructions.

For local Worker testing use `npx wrangler dev` with ignored `.dev.vars` secrets.
