# Northstar Realty DFW demo

A fictional real-estate brokerage website built with Next.js. It demonstrates an enquiry capture flow for the Nexora AI Lead Conversion System.

## Important demo notes
- Northstar Realty DFW is fictional.
- Property cards and prices are illustrative examples, not verified active listings.
- Do not use this demo to collect real customer information until the brokerage has approved the privacy notice, consent wording, data retention, and vendor arrangements.

## Run locally
```bash
npm install
npm run dev
``

## Lead webhook
The form posts to `/api/leads`. Configure these server-side environment variables in Vercel:
- `N8N_WEBHOOK_URL`: the n8n production webhook URL.
- `N8N_WEBHOOK_SECRET`: a long random secret also required by the n8n workflow as the `x-nexora-secret` header.

The API forwards only name, email, optional phone, message, consent, source, and submission timestamp. Keep the secret out of browser code and never commit real credentials.

## Deploy
Connect this repository to the Vercel project `northstar-realty-dfw`. Vercel should detect Next.js automatically.
