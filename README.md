# Nexora AI website

Nexora AI is an agency website for practical AI automation, AI agents and assistants, websites and applications, growth workflows, business intelligence, and connected systems.

## Website
The site is deployed through the existing Vercel project:
https://northstar-realty-dfw-9c2y.vercel.app/

The project/repository slug still contains its original Northstar name for continuity. The public website branding and content are Nexora AI.

## Lead enquiry architecture
1. The website form posts to the same-origin `/api/leads` route.
2. The server validates the submitted name, email, phone, message, consent, and hidden spam-trap field.
3. The server forwards the enquiry to the existing n8n webhook using the existing production environment variables.
4. The webhook URL and secret are server-side only and are never exposed in browser code.

## Existing integration — preserve
Keep the existing production Vercel environment variables unchanged:
- `N8N_WEBHOOK_URL`
- `N8N_WEBHOOK_SECRET`

The current integration continues to send the `x-nexora-secret` header and the lead fields `name`, `email`, `phone`, `message`, `consent`, and `submittedAt`. Do not rotate credentials, replace the webhook URL, or rebuild the n8n workflow as part of routine website edits.

## Environment variables
See `.env.example`. Configure values only in Vercel project environment settings, never in client-side code or committed files.

## Local development
```bash
npm install
npm run dev
```

## Production verification
- Open the production website and submit one synthetic enquiry.
- Confirm the n8n execution completes.
- Confirm the matching row appears in the connected Google Sheet.
- Confirm the configured email notification is delivered.
- Confirm invalid submissions are rejected and the honeypot does not forward spam.
- Check the live privacy notice and approve data retention, consent, and vendor arrangements before collecting real customer data.

A successful Vercel build confirms the code compiles; it does not by itself prove that the external n8n workflow, spreadsheet, or email notification succeeded.
