import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { CONTACT_ENDPOINT } from "@/lib/contact-client";
import { contact } from "@/lib/site-data";

export const Route = createFileRoute("/privacy-policy")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Privacy Policy | Green Acre Designs" },
      {
        name: "description",
        content:
          "How Green Acre Designs handles enquiries and personal information under POPIA and applicable data protection laws.",
      },
      { property: "og:title", content: "Privacy Policy | Green Acre Designs" },
      {
        property: "og:description",
        content: "Your personal information and privacy rights when contacting Green Acre Designs.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return (
    <LegalPage
      label="Your information"
      title="Privacy Policy"
      intro="This notice explains how we handle personal information when you visit our website or request our services."
    >
      <h2>1. Who we are</h2>
      <p>
        Green Acre Designs operates this website from South Africa. For questions about this notice
        or to reach the person responsible for privacy matters contact{" "}
        <a href={`mailto:${contact.email}`}>{contact.email}</a> or {contact.phone}. Our business
        address is {contact.address}.
      </p>
      <h2>2. Information we collect</h2>
      <p>
        The contact form collects your name | company if provided | email address | phone number |
        project type | budget range | timeline and project description. It also records the
        submission time and the version of the privacy notice you acknowledged.
      </p>
      <p>
        Our hosting and website service providers may process technical information such as IP
        addresses | browser information and diagnostic logs to deliver and secure the website.
        External font services receive the connection information needed to display their content.
      </p>
      <h2>3. Why we use it</h2>
      <p>
        We use enquiry information to respond to you | prepare a quotation | discuss your project |
        keep a record of communications and protect the website from misuse. Where a project
        proceeds we use relevant information to perform our agreement and meet legal obligations.
      </p>
      <p>
        Processing is based on an applicable lawful ground under the Protection of Personal
        Information Act 4 of 2013 (POPIA). This may include steps you request before a contract |
        performance of a contract | a legal obligation or a legitimate interest in responding to and
        managing enquiries. Consent is requested separately where required. Acknowledging this
        notice does not subscribe you to marketing.
      </p>
      <h2>4. Providing your details</h2>
      <p>
        Company information is optional. The remaining form fields are required to submit an online
        request. If you prefer not to use the form you can contact us by phone or email. Without
        enough contact and project information we may not be able to respond or prepare a quote.
      </p>
      <p>
        Please do not submit identity documents | payment card details | health information or other
        sensitive information through this form. Share another person's information only if you are
        authorised to do so.
      </p>
      <h2>5. Storage and sharing</h2>
      <p>
        Form submissions are stored in a private enquiry record{" "}
        {CONTACT_ENDPOINT ? "on our website hosting account with Afrihost" : "using Lovable Cloud"}.
        Access is restricted to authorised business personnel and service providers who need it for
        the stated purposes. Our designated enquiry inbox is {contact.email}.
      </p>
      <p>
        We may share necessary information with providers supporting hosting | enquiry storage |
        business communications and project delivery. Information may also be disclosed where
        required by law or to protect lawful rights. We do not sell enquiry information or use it
        for unrelated advertising.
      </p>
      <h2>6. Processing outside South Africa</h2>
      <p>
        Cloud hosting and other providers may process information outside South Africa. Transfers
        must meet an applicable condition under section 72 of POPIA. This may involve adequate
        protection under law or binding agreements or another permitted basis. Contact us for
        information about the safeguards relevant to your enquiry.
      </p>
      <h2>7. Retention and security</h2>
      <p>
        Enquiry records are retained for as long as reasonably needed to respond | manage related
        projects or resolve a dispute. Records may be kept longer where required or permitted by
        law. When no longer needed they should be securely deleted or de-identified. Backup and
        service logs may remain until the provider's normal retention cycle ends.
      </p>
      <p>
        Reasonable technical and organisational safeguards are used to protect personal information.
        No internet transmission or storage system is completely secure. Where a security compromise
        occurs we will follow applicable notification obligations under POPIA.
      </p>
      <h2>8. Your rights</h2>
      <p>
        Subject to applicable legal requirements you may ask whether we hold your personal
        information | request access | ask for correction or deletion | object to processing or
        withdraw consent where processing relies on consent. Withdrawal does not affect lawful
        processing before withdrawal. We may need to verify your identity before acting on a
        request.
      </p>
      <p>
        Send requests to <a href={`mailto:${contact.email}`}>{contact.email}</a>. Access requests
        may be subject to POPIA and the Promotion of Access to Information Act 2 of 2000 (PAIA). You
        can complain directly to the{" "}
        <a href="https://inforegulator.org.za/" target="_blank" rel="noreferrer">
          Information Regulator of South Africa
        </a>{" "}
        without first contacting us.
      </p>
      <h2>9. International privacy rights</h2>
      <p>
        South African law is our primary framework. Additional mandatory privacy laws may apply in
        other jurisdictions. The EU GDPR or UK GDPR applies only where its territorial scope is met.
        If applicable your rights may also include restriction of processing | portability and a
        complaint to your local supervisory authority. Relevant international transfer requirements
        must be met.
      </p>
      <p>
        We do not use contact-form information for automated decisions that produce legal or
        similarly significant effects. This notice is not a claim of certification or compliance
        with every law worldwide.
      </p>
      <h2>10. Cookies and updates</h2>
      <p>
        See our <Link to="/cookie-policy">Cookie Policy</Link> for website technologies. We may
        update this notice when our practices or legal requirements change. The date above
        identifies the current version.
      </p>
      <h2>Legal references</h2>
      <p>
        <a
          href="https://www.gov.za/documents/protection-personal-information-act"
          target="_blank"
          rel="noreferrer"
        >
          POPIA
        </a>{" "}
        |{" "}
        <a
          href="https://www.gov.za/documents/promotion-access-information-act"
          target="_blank"
          rel="noreferrer"
        >
          PAIA
        </a>{" "}
        |{" "}
        <a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj" target="_blank" rel="noreferrer">
          EU GDPR where applicable
        </a>
        .
      </p>
    </LegalPage>
  );
}
