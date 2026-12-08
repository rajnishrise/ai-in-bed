import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, publisher } from "@/lib/schema";
import { CONTACT_EMAIL, INSTAGRAM_URL, REPO_URL, SITE_NAME, absoluteUrl } from "@/lib/site";

const title = "Contact";
const description = `How to reach the people behind ${SITE_NAME}: report a mistake, suggest a lesson or term, or ask a question.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { siteName: SITE_NAME, type: "website", locale: "en", title, description, url: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="wrap narrow section">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "ContactPage", name: `${title} · ${SITE_NAME}`, description, url: absoluteUrl("/contact"), publisher },
            breadcrumbs(["Contact", "/contact"]),
          ],
        }}
      />
      <p className="kicker">Contact</p>
      <h1>Get in touch</h1>
      <p className="lead">
        {SITE_NAME} is written and kept up to date by the {SITE_NAME} team. We read every message, and every
        correction is made in the open.
      </p>

      <h2 className="section-title" style={{ marginTop: 36 }}>
        Spotted a mistake?
      </h2>
      <p>
        Every lesson, guide and glossary page has a <strong>Suggest an edit</strong> link at the bottom. It opens a
        short form on GitHub with the page already filled in. You can also{" "}
        <a href={`${REPO_URL}/issues/new`} rel="noopener">
          open an issue directly
        </a>
        . Please say what is wrong and, if you can, link a source. Fixes are listed on the{" "}
        <Link href="/new">What&apos;s new</Link> page.
      </p>

      <h2 className="section-title" style={{ marginTop: 36 }}>
        Ideas, questions and partnerships
      </h2>
      <p>
        Want a topic covered, a term added, or have a question about the site? Send us a direct message on Instagram at{" "}
        <a href={INSTAGRAM_URL} rel="noopener me">
          @aiinbed
        </a>
        {CONTACT_EMAIL && (
          <>
            {" "}
            or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </>
        )}
        .
      </p>

      <h2 className="section-title" style={{ marginTop: 36 }}>
        Contribute
      </h2>
      <p>
        The lessons are free to reuse under a Creative Commons licence, and anyone can propose new content. See{" "}
        <Link href="/contribute">how to contribute</Link>, read about <Link href="/about#editorial">how we write and
        check lessons</Link>, or see our <Link href="/privacy">privacy policy</Link>.
      </p>
    </div>
  );
}
