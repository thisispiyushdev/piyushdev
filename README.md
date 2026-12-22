# Piyush's portfolio

Next.js renders the portfolio and four section pages. Cloudflare Pages serves the static output and runs the contact endpoint as a Pages Function. Local Next.js development uses the same email handler.

## Local development

Use Node 22.20.0 and run `npm ci`, then `npm run dev`. For email, copy `.env.example` to `.env.local` and fill in the EmailJS settings. Never commit credentials or put them under public/ or a NEXT_PUBLIC_ variable.

## Deploy with Cloudflare Pages

1. Push this version to GitHub. In [Cloudflare](https://dash.cloudflare.com/) open Workers & Pages, create an application, choose Pages and import the existing GitHub repository.
2. Select the branch containing this setup. Choose **None** as framework preset. Keep the root at the repository root, use `npm run build:cloudflare` as build command and `.pages-build/out` as output directory.
3. Save and deploy. The root-level `functions/api/contact.ts` is compiled separately by Pages. Dashboard drag-and-drop of the output alone omits the email endpoint.
4. Under Settings → Variables and Secrets add each of these as an encrypted production secret. Redeploy after saving.

| Name | Value |
| --- | --- |
| EMAILJS_SERVICE_ID | Connected email service ID |
| EMAILJS_TEMPLATE_ID | Contact template ID |
| EMAILJS_PUBLIC_KEY | Current EmailJS public key |
| EMAILJS_PRIVATE_KEY | Current EmailJS private key |

5. In EmailJS, allow server requests under Account → Security. Use a fixed recipient and the default From Email. Set From Name to `{{user_name}}`, Reply To to `{{user_email}}` and subject to `Portfolio inquiry — {{subject}}`. Paste [the template](templates/emailjs-contact.html) in the HTML editor. Rotate any previously exposed credentials.
6. Optionally set `NEXT_PUBLIC_WHATSAPP_NUMBER` as a public build variable with country code and digits only. Leave it unset to hide the WhatsApp button.
7. Visit the assigned pages.dev URL, refresh /projects and test the contact form. A 503 indicates missing secrets. If the Function logs an EmailJS 403, verify server API access and the key pair. An EmailJS success response indicates acceptance, not guaranteed inbox delivery.
8. To connect a domain, add it in the Pages project's Custom domains tab and follow the DNS instructions.

For a local Cloudflare preview, run `npm run build:cloudflare` and `npx wrangler@4 pages dev .pages-build/out` from the repository root. Use a git-ignored .dev.vars file for local Function secrets.

[Cloudflare Pages Git deployment](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/) · [Function secrets](https://developers.cloudflare.com/pages/functions/bindings/) · [EmailJS server access](https://www.emailjs.com/docs/examples/nodejs/)
