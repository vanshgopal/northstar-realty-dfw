import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "Privacy information for enquiries submitted to Nexora AI."
};

export default function PrivacyPage() {
  return (
    <main className="policy-page">
      <div className="policy-wrap">
        <Link href="/" className="policy-back">← Back to Nexora AI</Link>
        <p className="eyebrow">NEXORA AI</p>
        <h1>Privacy notice</h1>
        <p className="policy-lead">This notice explains how Nexora AI handles information submitted through the project enquiry form on this website.</p>
        <h2>Information submitted</h2>
        <p>The enquiry form may collect your name, email address, optional phone number, the service you are interested in, and the message you choose to send. Please do not submit passwords, payment details, identity documents, or sensitive personal information.</p>
        <h2>How information is used</h2>
        <p>Submitted information is used to review and respond to your enquiry. The website may transmit the form details to a connected automation workflow for lead handling and notification. Access should be limited to people who need the information to respond.</p>
        <h2>Service providers</h2>
        <p>Website hosting, automation, AI, spreadsheet, and email services may process information as part of the enquiry workflow. Their own privacy terms apply to their services. Do not submit information that you are not authorized to share.</p>
        <h2>Retention and requests</h2>
        <p>Enquiry information should be retained only as long as needed for its business purpose and applicable obligations. To request access, correction, or deletion of an enquiry, contact Nexora AI using the contact form and identify the email address used in the enquiry.</p>
        <h2>Updates</h2>
        <p>This notice may be updated as the website and connected services change. Before processing sensitive or regulated information, the relevant business should establish appropriate legal terms, retention rules, security controls, and vendor arrangements.</p>
        <p className="policy-updated">Last updated: December 2026</p>
      </div>
    </main>
  );
}
