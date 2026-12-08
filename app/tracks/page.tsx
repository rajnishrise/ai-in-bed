import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";
import { TrackGrid } from "@/components/TrackGrid";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AI Learning Paths: Free Tracks for Work, Builders and Engineers",
  description: "Guided paths through the AI in Bed lessons for different goals: AI for everyone, AI at work, builders and ML engineers.",
  alternates: { canonical: "/tracks" },
};

export default function TracksPage() {
  return (
    <div className="wrap section">
      <JsonLd data={{ "@context": "https://schema.org", ...breadcrumbs(["Tracks", "/tracks"]) }} />
      <p className="kicker">Tracks</p>
      <h1>Pick a path for your goal</h1>
      <p className="lead" style={{ maxWidth: "36rem" }}>
        Levels go from easy to hard. Tracks cut across them for a goal: a hand-picked order of lessons for where you
        want to end up.
      </p>
      <TrackGrid />

      <div style={{ maxWidth: "40rem" }}>
        <h2 className="section-title" style={{ marginTop: 44 }}>
          How to choose a track
        </h2>
        <p>
          <strong>AI for everyone</strong> is the place to start if you have never studied AI. It explains what AI is,
          how chatbots like ChatGPT produce answers, how to write prompts that work, and how to spot mistakes and scams.
          No maths or coding is needed.
        </p>
        <p>
          <strong>AI at work</strong> is for people who already use AI tools and want better results in their job this
          week: drafting, summarising, research, and knowing when an answer needs checking. It skips most of the theory.
        </p>
        <p>
          <strong>Builder</strong> is for developers and makers who want to put AI into an app or workflow. It covers
          how language models work under the hood, retrieval (RAG), agents, evaluation and running models yourself.
          Some coding experience helps.
        </p>
        <p>
          <strong>ML engineer</strong> goes deepest: how models learn, neural networks, transformers, training and
          fine-tuning. It suits students and engineers aiming for a technical role, and pairs well with the free
          university courses linked in each lesson.
        </p>

        <h2 className="section-title" style={{ marginTop: 36 }}>
          Tracks, levels or the 30-day plan?
        </h2>
        <p>
          The same lessons appear in three orders. <Link href="/level/beginner">Levels</Link> go from easy to hard and
          cover everything. Tracks pick only the lessons that matter for one goal, so they are shorter. The{" "}
          <Link href="/learn-ai-in-30-days">30-day plan</Link> spreads every lesson over a month, a few a night, with review nights built in. Your progress is shared between all three, so you can switch
          at any time without losing your place.
        </p>
      </div>
    </div>
  );
}
