# Northstar Realty DFW demo

A fictional real-estate brokerage website built with Next.js. It demonstrates the Nexora AI Lead Conversion System.

## Demo boundaries
- Northstar Realty DFW is fictional.
- Property cards and prices are illustrative, not verified active listings.
- Do not use this demo to collect real customer information.
- The privacy page is a demonstration notice, not a live-business legal policy.
- Before a real client launch, obtain approval for privacy/consent wording, retention, access controls, vendor arrangements, and applicable legal requirements.

## Current architecture
1. The website form posts to the same-origin `/api/leads` route.
2. The server route validates the fields and forwards the enquiry to the n8n production webhook.
3. n8n validates the lead and uses Gemini to prepare a summary and Hot/Warm/Cold classification.
4. n8n can save the test record in Google Sheets and send a notification through Gmail.

The webhook secret is server-side only. Never put it in browser code or commit it to this repository.

## Environment variables
Configure these in the Vercel project:
- `N8N_WEBHOOK_URL`: the n8n production webhook URL.
- `N8N_WEBHOOK_SECRET`: the same long random secret expected by the n8n webhook authentication.

## Local development
```bash
npm install
npm run dev
```

## Production checklist
- [ ] Use a permanently hosted n8n instance with persistent storage and backups.
- [ ] Confirm the workflow is active and the production webhook is registered.
- [ ] Test a synthetic enquiry from the deployed website.
- [ ] Verify the matching row appears in the test spreadsheet.
- [ ] Verify the notification arrives in the intended test inbox.
- [ ] Verify invalid submissions are rejected.
- [ ] Replace this demo privacy notice with client-approved legal copy.
- [ ] Connect the client's own CRM, email, calendar, and accounts only after written approval.
- [ ] Remove illustrative property cards or replace them with authorized, verified listings.
- [ ] Confirm mobile, accessibility, and security checks before client launch.

## Deploy
The repository is connected to Vercel. Pushes to the production branch should trigger a deployment.
