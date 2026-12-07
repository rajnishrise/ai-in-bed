import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "AI in Bed: a case study on how a real company uses AI";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCaseStudy((await params).slug)!;
  return ogImage({ kicker: `Case study · ${c.sector}`, title: c.title, subtitle: c.card });
}
