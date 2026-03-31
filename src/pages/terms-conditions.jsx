import React from "react";
import LegalDocLayout from "../assets/component/legal-doc-layout";

const SECTIONS = [
  {
    id: "introduction",
    heading: "1. Introduction",
    tocLabel: "Introduction",
    paragraphs: [
      "Welcome to CarCred. These Terms & Conditions (“Terms”) govern your access to and use of the website, platform, and related services operated by Synergenius Growth Pvt. Ltd. (“CarCred”, “we”, “us”, or “our”) in connection with dealer-side automotive finance workflows.",
      "By using our services, you agree to these Terms. If you do not agree, you must not use the platform. We may update these Terms from time to time; the “Last updated” date at the top of this page will change when we do.",
    ],
  },
  {
    id: "definitions",
    heading: "2. Definitions",
    tocLabel: "Definitions",
    paragraphs: [
      "“Platform” means the CarCred web properties, software interfaces, APIs, and related tools made available to authorised dealerships and partners.",
      "“User”, “you”, or “your” means the individual or entity accessing the Platform, including employees or representatives acting on behalf of a dealership or partner organisation.",
      "“Lender” means a financial institution or NBFC that may receive or process applications facilitated through the Platform.",
    ],
  },
  {
    id: "eligibility",
    heading: "3. Eligibility & accounts",
    tocLabel: "Eligibility & accounts",
    paragraphs: [
      "You represent that you have authority to bind your organisation when you register or use the Platform. You must provide accurate registration information and keep credentials secure.",
      "We may suspend or terminate access if we reasonably believe there is misuse, fraud, or a breach of these Terms or applicable law.",
    ],
  },
  {
    id: "use-of-services",
    heading: "4. Use of services",
    tocLabel: "Use of services",
    paragraphs: [
      "The Platform is provided to support structured origination, lender coordination, and operational visibility for dealer finance teams. You agree to use it only for lawful purposes and in line with any documentation or policies we publish.",
      "You must not attempt to gain unauthorised access to systems, scrape the Platform in violation of our policies, introduce malware, or interfere with other users’ use of the service.",
    ],
  },
  {
    id: "intellectual-property",
    heading: "5. Intellectual property",
    tocLabel: "Intellectual property",
    paragraphs: [
      "CarCred retains all rights, title, and interest in the Platform, branding, and underlying technology, subject to any open-source or third-party licences we disclose.",
      "You retain ownership of data you submit. You grant us a limited licence to host, process, and display that data as needed to operate and improve the Platform, in line with our Privacy Policy.",
    ],
  },
  {
    id: "third-parties",
    heading: "6. Third parties & lenders",
    tocLabel: "Third parties & lenders",
    paragraphs: [
      "Lenders and other partners may have their own terms, credit policies, and approvals. CarCred does not guarantee any particular approval, rate, or payout outcome. Your relationship with each lender remains between you and that institution.",
      "Links to third-party sites are provided for convenience; we are not responsible for their content or practices.",
    ],
  },
  {
    id: "disclaimers",
    heading: "7. Disclaimers",
    tocLabel: "Disclaimers",
    paragraphs: [
      "The Platform is provided on an “as is” and “as available” basis to the fullest extent permitted by law. We disclaim implied warranties where allowable, including merchantability and fitness for a particular purpose.",
      "We do not warrant uninterrupted or error-free operation. Scheduled maintenance, integrations, or third-party outages may affect availability.",
    ],
  },
  {
    id: "limitation-of-liability",
    heading: "8. Limitation of liability",
    tocLabel: "Limitation of liability",
    paragraphs: [
      "To the maximum extent permitted by applicable law, CarCred and its affiliates will not be liable for any indirect, incidental, special, consequential, or punitive damages, or loss of profits, data, or goodwill, arising from your use of the Platform.",
      "Our aggregate liability for claims relating to the Platform in any twelve-month period is limited to the fees paid by you to CarCred for the Platform in that period, or if none, to INR 10,000, except where liability cannot be limited by law.",
    ],
  },
  {
    id: "indemnity",
    heading: "9. Indemnity",
    tocLabel: "Indemnity",
    paragraphs: [
      "You agree to indemnify and hold harmless CarCred and its officers, directors, and employees from claims, damages, losses, and expenses (including reasonable legal fees) arising from your misuse of the Platform, violation of these Terms, or infringement of third-party rights, except to the extent caused by our gross negligence or wilful misconduct.",
    ],
  },
  {
    id: "governing-law",
    heading: "10. Governing law & disputes",
    tocLabel: "Governing law & disputes",
    paragraphs: [
      "These Terms are governed by the laws of India. Subject to mandatory provisions, courts at Raipur, Chhattisgarh shall have exclusive jurisdiction over disputes arising from these Terms or the Platform.",
      "You may also use the grievance mechanism described on our Grievance Redressal page for service-related concerns.",
    ],
  },
  {
    id: "contact",
    heading: "11. Contact",
    tocLabel: "Contact",
    paragraphs: [
      "For questions about these Terms, contact us at info@carcred.co.in or write to: Synergenius Growth Pvt. Ltd., Ring Road No. 1, Raipura, Raipur - 492009, Chhattisgarh, India.",
    ],
  },
];

export default function TermsConditionsPage() {
  return (
    <LegalDocLayout
      title="Terms & conditions"
      updatedLabel="Last updated: 30 March 2026"
      sections={SECTIONS}
    />
  );
}
