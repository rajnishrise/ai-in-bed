import type { Metadata } from "next";
import Link from "next/link";
import { levels, totalLessons } from "@/content";
import { glossary } from "@/content/glossary";
import { resources } from "@/content/resources";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, organization } from "@/lib/schema";
import { INSTAGRAM_URL, REPO_URL, SITE_NAME, absoluteUrl } from "@/lib/site";

const title = "About AI in Bed: Free, Open-Source AI Lessons";
const description = `What AI in Bed is: a free, open-source site that teaches AI in ten-minute lessons on your phone, with ${totalLessons} lessons, a ${glossary.length}-term glossary and a library of ${resources.length} free courses and books.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  openGraph: { siteName: SITE_NAME, type: "website", locale: "en", title, description, url: "/about" },
};

const sections: { href: string; text: string; label: string }[] = [
  { href: "/learn", text: `${totalLessons} lessons in ${levels.length} levels, beginner to advanced`, label: "Learn" },
  { href: "/tracks", text: "Guided paths for work, building and ML engineering", label: "Tracks" },
  { href: "/glossary", text: `${glossary.length} AI terms explained in plain English`, label: "Glossary" },
  { href: "/everyday-ai", text: "Practical guides to using AI tools for everyday jobs", label: "Everyday AI" },
  { href: "/blog", text: "Answers to the questions people ask about AI", label: "Blog" },
  { href: "/resources", text: `${resources.length} free courses, books, papers and tools from other teachers`, label: "Library" },
];

/** Says plainly who and what AI in Bed is, so search engines can tie the name to the site. */
export default function AboutPage() {
  return (
    <div className="wrap narrow section">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AboutPage",
              name: title,
              description,
              url: absoluteUrl("/about"),
              isPartOf: { "@id": absoluteUrl("/#website") },
              about: { "@id": organization["@id"] },
              mainEntity: { "@id": organization["@id"] },
            },
            breadcrumbs(["About", "/about"]),
          ],
        }}
      />
      <p className="kicker">About</p>
      <h1>About AI in Bed</h1>
      <p className="lead">
        AI in Bed is a free website for learning artificial intelligence in calm, ten-minute lessons, made to be read on
        a phone before you sleep. No sign-up, no paywall, and no ads in lessons.
      </p>

      <h2 className="section-title" style={{ marginTop: 36 }}>
        What you&apos;ll find here
      </h2>
      <ul className="link-list">
        {sections.map((s) => (
          <li key={s.href}>
            <Link href={s.href}>
              <span>{s.text}</span>
              <span className="muted">{s.label}</span>
            </Link>
          </li>
        ))}
      </ul>

      <h2 className="section-title" style={{ marginTop: 36 }}>
        How the lessons are made
      </h2>
      <p>
        Every lesson is an original, short summary of one idea, with a drawn or interactive explainer and a few quick
        checks that come back on a spaced schedule so you remember them. Each lesson credits and links to the open and
        free material it draws on, such as courses from Stanford, fast.ai, Google and Hugging Face, so you can go deeper.
      </p>
      <p>
        Your progress is saved in your own browser, not on a server. Pages you visit work offline, and the site can be
        installed on your phone&apos;s home screen.
      </p>

      <h2 id="editorial" className="section-title" style={{ marginTop: 36 }}>
        Editorial standards
      </h2>
      <p>
        Lessons, blog posts, comparisons and guides are written by the AI in Bed team with AI help, then checked against
        the primary sources they cite: research papers, official documentation and university courses. Every page starts
        with a short, direct answer and lists its sources so you can verify it.
      </p>
      <p>
        Each page shows when it was published or last reviewed. When tools, prices or facts change we update the page and
        its date. Spotted a mistake? Every page has a &ldquo;Suggest an edit&rdquo; link, and corrections are made in the
        open on GitHub.
      </p>

      <h2 className="section-title" style={{ marginTop: 36 }}>
        Open source
      </h2>
      <p>
        The whole site is open source on <a href={REPO_URL}>GitHub</a>. Anyone can report a mistake, suggest a topic or
        write a lesson. See <Link href="/contribute">how to contribute</Link>.
      </p>
      <p id="license">
        <strong>Licence.</strong> Lessons, quizzes, blog posts, comparisons, guides, the glossary and our illustrations
        are licensed under{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/" rel="license">
          Creative Commons Attribution 4.0 (CC BY 4.0)
        </a>
        : you can share and adapt them for any purpose, including in your own course, as long as you credit &ldquo;AI in
        Bed (aiinbed.com)&rdquo;. The code is MIT licensed. Material we link to keeps its own licence, listed in the{" "}
        <Link href="/resources">Library</Link>.
      </p>

      <h2 className="section-title" style={{ marginTop: 36 }}>
        Find us
      </h2>
      <p>
        AI in Bed lives at <a href={absoluteUrl("/")}>aiinbed.com</a>. Short lessons also go out on Instagram at{" "}
        <a href={INSTAGRAM_URL} rel="me noopener">
          @aiinbed
        </a>
        . To report a mistake or ask a question, see <Link href="/contact">Contact</Link>.
      </p>
    </div>
  );
}
