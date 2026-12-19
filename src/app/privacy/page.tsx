import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Demo Privacy Notice",
  description: "Privacy information for the Northstar Realty DFW demonstration website."
};

export default function PrivacyPage() {
  return (
    <main className="policy-page">
      <div className="policy-wrap">
        <Link href="/" className="policy-back">← Back to Northstar Realty DFW</Link>
        <p className="eyebrow">DEMONSTRATION WEBSITE</p>
        <h1>Privacy notice</h1>
        <p className="policy-lead">Northstar Realty DFW is a fictional demonstration website created to show how a business enquiry and AI lead-management workflow could operate.</p>
        <h2>Please do not submit real personal information</h2>
        <p>This website is not operated by a real estate brokerage and is not accepting genuine property enquiries. Use fictional test details only. Do not enter financial, identity, property-access, or other sensitive information.</p>
        <h2>What happens to demo form submissions?</h2>
        <p>If the demonstration form is connected and working, information entered into it may be transmitted to a demonstration automation workflow. That workflow may process the submitted fields using connected automation and AI services, and may place test records in a spreadsheet or send a test notification email.</p>
        <h2>What information should be entered?</h2>
        <p>For demonstrations, use invented names, test email addresses that you control, and non-sensitive example messages. Do not submit information about another person without their permission.</p>
        <h2>Third-party services</h2>
        <p>The demonstration may rely on hosting, automation, AI, spreadsheet, and email providers. Their own terms and privacy policies govern their services. This page does not claim that any real brokerage has approved or adopted those providers.</p>
        <h2>Not a legal privacy policy for a live business</h2>
        <p>Before adapting this system for a real estate business, the business must approve its privacy notice, lawful basis and consent wording, retention period, access controls, vendor agreements, and any applicable US state privacy requirements. This demonstration notice is not legal advice and must be replaced before production use.</p>
        <p className="policy-updated">Demonstration notice · December 2026</p>
      </div>
    </main>
  );
}
