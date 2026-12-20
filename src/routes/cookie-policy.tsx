import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { contact } from "@/lib/site-data";

export const Route = createFileRoute("/cookie-policy")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Cookie Policy | Green Acre Designs" },
      {
        name: "description",
        content:
          "Cookies and external website services used by Green Acre Designs and your browser choices.",
      },
      { property: "og:title", content: "Cookie Policy | Green Acre Designs" },
      {
        property: "og:description",
        content: "Website technologies and privacy choices at Green Acre Designs.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CookiePolicy,
});

function CookiePolicy() {
  return (
    <LegalPage
      label="Website technologies"
      title="Cookie Policy"
      intro="Cookies are small files a website may store in your browser. Similar technologies can store preferences or support security."
    >
      <h2>1. Our website</h2>
      <p>
        The website does not currently include advertising pixels or optional analytics tools added
        by Green Acre Designs. The contact form does not require a tracking cookie. Website hosting
        and security services may use essential technologies to deliver the site and prevent abuse.
      </p>
      <h2>2. External services</h2>
      <p>
        Fonts are loaded from Google Fonts. Project images and video are delivered through hosted
        media services. These requests share technical connection information with the relevant
        provider. Our LinkedIn link opens an external website rather than embedding a social feed.
        Once you follow an external link that site's own cookie practices apply.
      </p>
      <h2>3. Your choices</h2>
      <p>
        You can inspect | block or delete cookies using your browser's privacy settings. Blocking
        essential technologies may affect website functions. If optional tracking is introduced we
        will update this notice and provide consent controls where required before enabling that
        tracking.
      </p>
      <h2>4. Contact</h2>
      <p>
        For questions contact <a href={`mailto:${contact.email}`}>{contact.email}</a>. Read our{" "}
        <Link to="/privacy-policy">Privacy Policy</Link> for information about enquiry records and
        your privacy rights.
      </p>
    </LegalPage>
  );
}
