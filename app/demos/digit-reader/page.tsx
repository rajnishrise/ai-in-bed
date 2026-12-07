import type { Metadata } from "next";
import Link from "next/link";
import { DigitReader } from "@/components/DigitReader";
import { JsonLd } from "@/components/JsonLd";
import { SITE_NAME, absoluteUrl } from "@/lib/site";

const path = "/demos/digit-reader";
const title = "Draw a Digit: A Neural Network That Reads Handwriting in Your Browser";
const description =
  "Draw a number from 0 to 9 and watch a small neural network guess it, live, in your browser. See what it sees and which neurons fire. Free, private, no sign-up.";

export const metadata: Metadata = {
  title: { absolute: `${title} · ${SITE_NAME}` },
  description,
  alternates: { canonical: path },
  openGraph: { siteName: SITE_NAME, type: "website", locale: "en", title, description, url: path },
};

export default function DigitReaderPage() {
  const url = absoluteUrl(path);
  return (
    <div className="wrap narrow section">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebApplication",
              name: "AI in Bed digit reader",
              url,
              description,
              applicationCategory: "EducationalApplication",
              operatingSystem: "Any (runs in the browser)",
              isAccessibleForFree: true,
              offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: SITE_NAME, item: absoluteUrl("/") },
                { "@type": "ListItem", position: 2, name: "Digit reader demo", item: url },
              ],
            },
          ],
        }}
      />
      <p className="kicker">Demo · Runs in your browser</p>
      <h1>Draw a digit. The AI reads it.</h1>
      <p className="lead">
        A small neural network, running right here on your device, guesses which number you drew. Nothing you draw leaves
        your screen.
      </p>

      <DigitReader />

      <section className="blog-section">
        <h2>How it works</h2>
        <ol className="lesson-ul workflow">
          <li>
            <strong>Shrink.</strong> Your drawing is cropped, scaled into a 20 × 20 box and centred on a 28 × 28 grid,
            the same way the training pictures were prepared. That&apos;s the small picture labelled &quot;What it sees&quot;.
          </li>
          <li>
            <strong>Weigh.</strong> Each of the 784 pixels is multiplied by learned{" "}
            <Link href="/glossary/parameters-weights">weights</Link> and fed to 128 neurons, then 64, then 10, one per
            digit. The dots show the 64 neurons in the second layer: brighter means firing harder.
          </li>
          <li>
            <strong>Decide.</strong> The last layer&apos;s scores become probabilities that add up to 100%. The highest
            one is the guess.
          </li>
        </ol>
        <p>
          The network has about 110,000 weights, stored as small 8-bit numbers (that&apos;s{" "}
          <Link href="/glossary/quantisation">quantisation</Link>) so the whole model is about 110 KB. It learned from
          the 60,000 handwritten digits in the MNIST dataset, plus tilted, stretched and thickened copies so it copes
          with finger drawing. On MNIST&apos;s 10,000 test digits it gets 98.5% right.
        </p>
        <p>
          It still gets things wrong, especially digits drawn very small, very thin or in an unusual style. That&apos;s
          the gap between training data and the real world, which the lesson{" "}
          <Link href="/learn/beginner/data-is-everything">Data is everything</Link> explains.
        </p>
      </section>

      <section className="blog-section">
        <h2>Learn the ideas behind it</h2>
        <ul className="link-list">
          <li>
            <Link href="/learn/beginner/neural-networks-gently">
              <span>Neural networks, gently</span>
              <span className="muted">Beginner</span>
            </Link>
          </li>
          <li>
            <Link href="/learn/beginner/how-machines-learn">
              <span>How machines learn</span>
              <span className="muted">Beginner</span>
            </Link>
          </li>
          <li>
            <Link href="/learn/intermediate/cnns-and-rnns">
              <span>Seeing and remembering: CNNs and RNNs</span>
              <span className="muted">Intermediate</span>
            </Link>
          </li>
        </ul>
        <p className="muted small" style={{ marginTop: 20 }}>
          Training data: the MNIST database by Yann LeCun, Corinna Cortes and Christopher Burges (CC BY-SA 3.0). The model
          was trained for this site; the training script is in the site&apos;s open-source repository.
        </p>
      </section>
    </div>
  );
}
