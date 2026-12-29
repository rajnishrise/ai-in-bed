import { isLive } from "./publish";

/** Release notes for the "What's new" page. Newest first. Lessons are "level/slug". */
export type Release = {
  date: string;
  title: string;
  notes: string[];
  lessons: string[];
};

const allReleases: Release[] = [
  // Scheduled: hidden until their date (content/publish.ts).
  {
    date: "2027-01-20",
    title: "New on the blog: what is a vector database?",
    notes: [
      "A plain-English guide to vector databases: how search by meaning works, why RAG chatbots need one, and open-source options like pgvector, Chroma and FAISS.",
    ],
    lessons: [],
  },
  {
    date: "2027-01-16",
    title: "New on the blog: what is AGI?",
    notes: [
      "What artificial general intelligence means, why labs define it differently, what today's AI still can't do, and why nobody knows when it arrives.",
    ],
    lessons: [],
  },
  {
    date: "2027-01-13",
    title: "New on the blog: is it safe to use AI chatbots?",
    notes: [
      "What happens to your chats, what never to type in, how to turn off training on your data, and how to stay safe with AI agents.",
    ],
    lessons: [],
  },
  {
    date: "2027-01-09",
    title: "New on the blog: what is reinforcement learning?",
    notes: [
      "How AI learns by trial and error, from AlphaGo to the way chatbots and reasoning models are tuned, and what goes wrong when rewards are badly designed.",
    ],
    lessons: [],
  },
  {
    date: "2027-01-06",
    title: "New on the blog: how to spot AI-generated images, video and text",
    notes: [
      "Visual clues, why AI text detectors can't be trusted, how Content Credentials and SynthID work, and a 60-second checklist before you share.",
    ],
    lessons: [],
  },
  {
    date: "2027-01-02",
    title: "New on the blog: will AI take my job?",
    notes: [
      "What studies from the World Economic Forum, the ILO and Stanford actually show, which tasks are most exposed, and practical steps to take now.",
    ],
    lessons: [],
  },
  {
    date: "2026-12-30",
    title: "New on the blog: how do AI image generators work?",
    notes: [
      "Diffusion models explained simply: how image generators turn random noise into a picture, how your prompt steers it, and why hands and text go wrong.",
    ],
    lessons: [],
  },
  {
    date: "2026-12-08",
    title: "Two new comparisons, a printable cheat sheet and an open licence",
    notes: [
      "New comparisons: AI vs machine learning vs deep learning, and agentic AI vs generative AI.",
      "The glossary starts with the 15 terms to learn first, and there's a printable AI terms cheat sheet you can save as a PDF.",
      "The home page shows your first week, one night at a time, and the free AI courses guide has an at-a-glance table.",
      "Lessons and other writing are now licensed CC BY 4.0, so teachers and other courses can reuse them with credit. The code is MIT.",
      "20 key glossary terms, from AI agents to learning rate, now have full explanations with how it works, common mix-ups and something to try yourself. There's also a Contact page.",
    ],
    lessons: [],
  },
  {
    date: "2026-12-08",
    title: "Explain this, real-company case studies and a live AI demo",
    notes: [
      "Every lesson card and glossary word now has a ✦ Explain this button with a plainer version and an everyday example, written by hand.",
      "New case studies on how Netflix, Formula 1, Spotify, Google Maps, Duolingo, an NHS eye hospital, Waymo and Amazon use AI, with every claim linked to a source.",
      "Draw a digit and watch a small neural network read it, live in your browser, in the new digit reader demo.",
    ],
    lessons: [],
  },
  {
    date: "2026-12-07",
    title: "Six new guides and side-by-side comparisons",
    notes: [
      "New blog guides: what a large language model is, what MCP (Model Context Protocol) is, open-source vs closed AI models, reasoning models, multimodal AI, and AI alignment for beginners.",
      "A new Compare section puts commonly confused ideas side by side: supervised vs unsupervised learning, classification vs regression, overfitting vs underfitting, precision vs recall, training vs inference, CNN vs transformer, parameters vs hyperparameters, and chatbot vs AI agent.",
    ],
    lessons: [],
  },
  {
    date: "2026-11-26",
    title: "Everyday AI: the best tools for every job",
    notes: [
      "A new Everyday AI section with twelve practical guides: making videos, editing photos, generating images, writing, email, presentations, research, spreadsheets, meeting notes and transcription, music and audio, building apps without coding, and studying.",
      "Each guide names the best tools for the job (free and open-source picks clearly marked), a simple workflow, prompts you can copy, and what to watch out for.",
    ],
    lessons: [],
  },
  {
    date: "2026-11-25",
    title: "Eight more blog guides: RAG, tokens, transformers and more",
    notes: [
      "New plain-English guides: what RAG is, fine-tuning vs RAG vs prompt engineering (with LoRA), what tokens and context windows are, embeddings, how neural networks work, transformers and attention, how to run an LLM on your own laptop, and how to become an AI engineer.",
      "Each one starts with a short answer, links the lessons and glossary terms that go deeper, and answers the most common follow-up questions.",
    ],
    lessons: [],
  },
  {
    date: "2026-11-18",
    title: "A new blog: AI explained simply",
    notes: [
      "Eight plain-English guides to the questions people ask most: how ChatGPT works, AI vs machine learning vs deep learning, how to learn AI for free, generative AI, why AI hallucinates, prompting, whether you need maths, and AI agents.",
      "Each post starts with a short answer, links the free lessons that go deeper and the sources it draws on, and lets you tap any AI term for a definition.",
      "Glossary pages now point to the blog posts that explain each term, and there's an RSS feed for new posts.",
    ],
    lessons: [],
  },
  {
    date: "2026-10-26",
    title: "A 30-day plan, a page for every AI term and free certificates",
    notes: [
      "Learn AI in 30 days: a night-by-night plan through every lesson, with review nights and calendar reminders you can download.",
      "Every glossary term now has its own page with a plain-English answer, an everyday example and the lessons that teach it. Twelve new terms, from machine learning to AGI.",
      "A guide to free AI courses with certificates, from Harvard, the University of Helsinki, IBM, Kaggle and Hugging Face.",
      "Lessons list the key terms they use, and each lesson can be read as plain text by AI assistants by adding .md to its address.",
    ],
    lessons: [],
  },
  {
    date: "2026-10-16",
    title: "Twelve new lessons, offline reading and an app you can install",
    notes: [
      "Twelve new lessons, from a short history of AI to mixture-of-experts models.",
      "Install AI in Bed on your phone's home screen, and save a whole level or track to read with no signal.",
      "Every lesson now has a \"Suggest an edit\" link, and there's a guide for anyone who wants to help.",
      "This page, so you can see what changed since your last visit.",
    ],
    lessons: [
      "beginner/history-of-ai",
      "beginner/everyday-ai",
      "beginner/ai-and-jobs",
      "beginner/how-ai-makes-pictures",
      "intermediate/decision-trees",
      "intermediate/clustering",
      "intermediate/tokenisation",
      "intermediate/recommender-systems",
      "advanced/inference-and-serving",
      "advanced/mixture-of-experts",
      "advanced/distillation-and-small-models",
      "advanced/ai-and-robotics",
    ],
  },
  {
    date: "2026-10-16",
    title: "Play with the ideas: explainers, Python, tracks and listening mode",
    notes: [
      "Eight interactive explainers you can drag and tweak, from a single neuron to diffusion.",
      "Python examples that run right in the browser.",
      "Lessons on phones became swipeable cards.",
      "Listening mode reads lessons aloud, with a sleep timer.",
      "Four learning tracks and a final check with a shareable card for each level.",
    ],
    lessons: [
      "beginner/prompting-well",
      "beginner/ai-at-work",
      "beginner/spotting-ai-fakes",
      "beginner/using-ai-safely",
      "intermediate/testing-language-models",
      "intermediate/multimodal-models",
      "intermediate/open-models",
      "advanced/agents-in-depth",
      "advanced/reasoning-models",
      "advanced/alignment-and-interpretability",
    ],
  },
  {
    date: "2026-10-16",
    title: "A new look, search and nightly review",
    notes: [
      "A calmer, classier design with a new moon-and-stars logo.",
      "Search across lessons and the glossary, tap-to-define terms and a nightly streak.",
      "Spaced review brings back quiz questions just before you'd forget them.",
    ],
    lessons: [],
  },
  {
    date: "2026-10-06",
    title: "AI in Bed launches",
    notes: ["Twenty lessons across three levels, with infographics and quick quizzes."],
    lessons: [],
  },
];

/** Live release notes only: a note dated in the future appears on its day. */
export const releases: Release[] = allReleases.filter((r) => isLive(r.date));

/** Lessons from the latest release that added any, marked "New" in lesson lists. */
export const newLessonKeys = new Set(releases.find((r) => r.lessons.length)?.lessons);

