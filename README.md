# Nexora AI website

Nexora AI is a business website for practical AI automation, AI agents, websites and applications, growth workflows, and connected business systems.

## Lead enquiry architecture
1. The website form posts to the same-origin `/api/leads` route.
2. The server route validates the fields and forwards the enquiry to the existing n8n production webhook.
3. The server-side webhook URL and authentication secret remain configured in the connected Vercel project. They are never exposed in browser code.
4. The existing n8n workflow continues to handle lead processing, spreadsheet logging, and notifications.

## Environment variables
Keep the existing Northstar-connected Vercel project's production values unchanged:
- `N8N_WEBHOOK_URL`
- `N8N_WEBHOOK_SECRET`

Do not replace these values unless the existing n8n workflow endpoint or authentication is intentionally changed.

## Local development
```bash
npm install
npm run dev
```

## Production verification
- Submit one synthetic enquiry from the deployed website.
- Confirm the n8n execution completes.
- Confirm the matching row appears in the connected spreadsheet.
- Confirm the notification reaches the configured inbox.
- Check invalid submissions are rejected.
- Confirm privacy wording and data retention are approved for the live business.
