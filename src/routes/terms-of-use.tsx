import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { contact } from "@/lib/site-data";

export const Route = createFileRoute("/terms-of-use")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Website Terms & Disclaimer | Green Acre Designs" },
      {
        name: "description",
        content:
          "Website use and quotation enquiries at Green Acre Designs. South African law and mandatory consumer rights.",
      },
      { property: "og:title", content: "Website Terms & Disclaimer | Green Acre Designs" },
      {
        property: "og:description",
        content: "Terms for using our website and requesting an exhibition or design quotation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TermsOfUse,
});

function TermsOfUse() {
  return (
    <LegalPage
      label="Website use"
      title="Terms & Disclaimer"
      intro="These terms cover use of the Green Acre Designs website. Project-specific terms are agreed separately."
    >
      <h2>1. Website operator</h2>
      <p>
        This website is operated by Green Acre Designs. Our business address is {contact.address}.
        Contact us at <a href={`mailto:${contact.email}`}>{contact.email}</a> or {contact.phone}.
      </p>
      <h2>2. Information and enquiries</h2>
      <p>
        The website presents our exhibition and design services and examples of projects. It does
        not offer an online checkout. Sending a form requests a conversation or quotation. It does
        not confirm a booking | reserve space | accept a quotation or create a project contract.
      </p>
      <p>
        Project scope | pricing | payment | delivery | cancellation and any refund arrangements will
        be set out in a separate written quotation or agreement. No deposit or cancellation fee is
        created by these website terms. Mandatory consumer rights remain unaffected.
      </p>
      <h2>3. Website disclaimer</h2>
      <p>
        We aim to keep website information accurate and current. Images | drawings and past projects
        are illustrative and do not guarantee the same outcome for another site or event. Some
        non-project imagery is generated and represents design inspiration rather than completed
        client work.
      </p>
      <p>
        Information on this website is general information. It is not engineering certification |
        venue approval or a substitute for a project-specific design and safety assessment. Confirm
        specifications and suitability with us before relying on them for a project.
      </p>
      <h2>4. Intellectual property</h2>
      <p>
        Website text | designs | illustrations and photographs belong to their respective rights
        holders. You may view them for personal use or to consider our services. Reproduction or
        commercial reuse requires appropriate permission. Client trademarks and logos remain the
        property of their owners. Their display identifies projects or business relationships and
        does not imply an endorsement beyond that context.
      </p>
      <h2>5. Responsible use</h2>
      <p>
        Do not misuse the website | impersonate another person | send unlawful material | interfere
        with its operation or attempt to access private enquiry records. You are responsible for
        ensuring information you submit is accurate and that you are authorised to share it.
      </p>
      <h2>6. External links and availability</h2>
      <p>
        External websites have their own terms and privacy practices. We do not control their
        content or availability. We cannot promise uninterrupted availability of this website. These
        statements do not exclude duties imposed by law.
      </p>
      <h2>7. Liability and consumer protection</h2>
      <p>
        To the extent permitted by law we are not responsible for losses arising solely from
        reliance on general website content or circumstances beyond our reasonable control. Nothing
        in these terms excludes liability that cannot lawfully be excluded. This includes rights
        under the Consumer Protection Act 68 of 2008 and the Electronic Communications and
        Transactions Act 25 of 2002 where applicable.
      </p>
      <h2>8. Privacy</h2>
      <p>
        Enquiry information is handled as described in our{" "}
        <Link to="/privacy-policy">Privacy Policy</Link>. A contact-form acknowledgement is not
        permission for unrelated marketing.
      </p>
      <h2>9. Complaints and applicable law</h2>
      <p>
        Please send website or service concerns to{" "}
        <a href={`mailto:${contact.email}`}>{contact.email}</a>. South African law governs these
        website terms subject to any mandatory rights that apply in your jurisdiction. These terms
        do not prevent you from using a competent court | regulator or statutory complaints process.
      </p>
      <h2>10. Updates</h2>
      <p>
        We may update these terms. The current version is identified by the date above. Changes do
        not retrospectively alter a separately agreed project contract.
      </p>
      <h2>Legal references</h2>
      <p>
        <a
          href="https://www.gov.za/documents/electronic-communications-and-transactions-act"
          target="_blank"
          rel="noreferrer"
        >
          ECTA
        </a>{" "}
        |{" "}
        <a
          href="https://www.gov.za/documents/consumer-protection-act"
          target="_blank"
          rel="noreferrer"
        >
          Consumer Protection Act
        </a>
        .
      </p>
    </LegalPage>
  );
}
