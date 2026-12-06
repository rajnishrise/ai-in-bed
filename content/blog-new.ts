import type { BlogPost } from "./blog";

/**
 * Round three of the blog (December 2026): longer "explain it properly"
 * questions (LLMs, MCP, reasoning models, open vs closed models, multimodal
 * AI, alignment). Written answer-first for Google's complex-query ranking and
 * for AI assistants that quote short answers.
 */
export const newPosts: BlogPost[] = [
  {
    slug: "what-is-a-large-language-model",
    title: "What is a large language model (LLM)? A plain-English guide",
    seoTitle: "What Is a Large Language Model (LLM)? How LLMs Work, Simply Explained",
    description:
      "A large language model (LLM) is an AI trained on huge amounts of text to predict the next word. What LLMs are, how they are trained, what \"large\" means, examples like GPT, Claude, Gemini and Llama, and what they can't do.",
    topic: "How AI works",
    published: "2026-12-07",
    answer:
      "A large language model (LLM) is a neural network trained on a huge amount of text to predict the next token, a word or piece of a word. Doing that well across billions of examples teaches it grammar, facts and patterns of reasoning, so it can answer questions, write, summarise, translate and code. \"Large\" refers to its size: billions of learned numbers called parameters. GPT, Claude, Gemini, Llama and Mistral are all LLMs.",
    takeaways: [
      "An LLM is a next-token predictor trained on a vast amount of text.",
      "\"Large\" means billions of parameters and trillions of training tokens.",
      "Chat assistants are LLMs with extra training to follow instructions and be helpful.",
      "LLMs can be fluent and wrong, so check facts that matter.",
    ],
    sections: [
      {
        heading: "What an LLM actually does",
        blocks: [
          "Give an [LLM](/glossary/llm) some text and it works out how likely every possible next [token](/glossary/token) is, picks one, adds it to the text and repeats. Every answer you read from a chatbot was written that way, one small piece at a time.",
          "That sounds too simple to be smart. The trick is scale. To predict the next word in a physics textbook, a legal contract and a Python file, the model has to absorb a lot about physics, law and Python along the way.",
          { tip: "Want to watch next-word prediction happen? The beginner lesson [Meet the LLMs](/learn/beginner/meet-llms) walks through it with a live example." },
        ],
      },
      {
        heading: "How LLMs are trained, in three stages",
        blocks: [
          {
            ol: [
              "**Pretraining.** The model reads trillions of tokens of public text and code and learns to predict the next token. This is the expensive part: weeks on thousands of GPUs.",
              "**Instruction tuning.** It is trained further on example conversations, so it answers questions instead of just continuing text.",
              "**Preference tuning.** People (and sometimes other AI models) rank answers, and the model is nudged towards the better ones. This step is often called [RLHF](/glossary/rlhf).",
            ],
          },
          "The model under all of this is almost always a [transformer](/glossary/transformer), whose [attention](/glossary/attention) mechanism lets every word look at every other word in the context. Read [what a transformer is](/blog/what-is-a-transformer) for the details.",
        ],
      },
      {
        heading: "What makes a language model \"large\"?",
        blocks: [
          [
            "**Parameters.** The learned numbers inside the network. Small open models have 1 to 8 billion; frontier models have hundreds of billions or more.",
            "**Training data.** Modern LLMs see trillions of tokens, far more than a person could read in many lifetimes.",
            "**Compute.** Training a frontier model costs tens to hundreds of millions of dollars in computing time.",
          ],
          "Bigger is not always better for you. Small models run on a laptop, cost less and are often good enough. See [how to run an LLM locally](/blog/how-to-run-an-llm-locally).",
        ],
      },
      {
        heading: "What LLMs are good and bad at",
        blocks: [
          [
            "**Good at:** drafting and editing text, summarising, explaining, translating, brainstorming, writing and reviewing code, pulling structure out of messy text.",
            "**Bad at:** knowing what happened after their training cutoff, exact arithmetic without a tool, admitting they don't know, and anything where a confident wrong answer is costly.",
          ],
          "The main failure is [hallucination](/glossary/hallucination): fluent text that is not true. Tools like search and [RAG](/blog/what-is-rag) help, and so does asking for sources. More in [why AI hallucinates](/blog/why-does-ai-hallucinate).",
        ],
      },
    ],
    faqs: [
      {
        q: "Is ChatGPT an LLM?",
        a: "ChatGPT is a chat app built on top of LLMs made by OpenAI (the GPT family). The LLM is the model that writes the text; ChatGPT adds the chat interface, memory, tools like web search and safety systems.",
      },
      {
        q: "What is the difference between an LLM and generative AI?",
        a: "Generative AI is any AI that creates new content: text, images, audio or video. An LLM is the kind of generative AI that works with text (and often code). Image generators like Stable Diffusion are generative AI but not LLMs.",
      },
      {
        q: "What are examples of large language models?",
        a: "OpenAI's GPT models, Anthropic's Claude, Google's Gemini, Meta's Llama, Mistral's models, Alibaba's Qwen and DeepSeek. Llama, Mistral, Qwen and DeepSeek release open weights you can download.",
      },
      {
        q: "Do LLMs understand what they say?",
        a: "They build rich internal representations of meaning, enough to reason through many problems, but they learn from text alone and have no direct experience of the world. Researchers still debate how much this counts as understanding.",
      },
    ],
    lessons: ["beginner/meet-llms", "advanced/training-llms", "advanced/transformers", "intermediate/tokenisation"],
    sources: [
      { title: "Intro to Large Language Models (video)", url: "https://www.youtube.com/watch?v=zjkBMFhNj_g", by: "Andrej Karpathy" },
      { title: "Attention Is All You Need", url: "https://arxiv.org/abs/1706.03762", by: "Vaswani et al., 2017" },
      { title: "Hugging Face LLM Course", url: "https://huggingface.co/learn/llm-course", by: "Hugging Face", note: "Free course" },
    ],
  },

  {
    slug: "what-is-mcp-model-context-protocol",
    title: "What is MCP (Model Context Protocol)? Explained simply",
    seoTitle: "What Is MCP (Model Context Protocol)? A Simple Explanation with Examples",
    description:
      "MCP, the Model Context Protocol, is an open standard that lets AI assistants connect to tools and data (files, calendars, databases, apps) in one common way. How MCP works, servers vs clients, examples and safety tips.",
    topic: "AI agents",
    published: "2026-12-07",
    answer:
      "MCP (Model Context Protocol) is an open standard for connecting AI assistants to outside tools and data. Instead of every app building its own custom plug-in for every AI, a service publishes one MCP server, and any AI app that speaks MCP (an MCP client) can use it: read files, search a database, create a calendar event. People often call it \"USB-C for AI\". Anthropic introduced it in November 2024 and it is now supported widely.",
    takeaways: [
      "MCP is a shared plug format between AI apps and tools.",
      "An MCP server offers tools, data and prompts; an MCP client (the AI app) uses them.",
      "It turns a chatbot into an agent that can look things up and take actions.",
      "Only connect servers you trust, and approve actions that change things.",
    ],
    sections: [
      {
        heading: "The problem MCP solves",
        blocks: [
          "An AI model on its own can only read what you type. To be useful at work it needs your documents, tickets, code and calendar. Before MCP, every pairing needed custom glue: one integration for app A with AI B, another for app A with AI C, and so on.",
          "MCP replaces that with one shared protocol. Build an MCP server for your service once and it works with every assistant that supports MCP. Build MCP support into an assistant once and it can use every server.",
        ],
      },
      {
        heading: "How MCP works",
        blocks: [
          {
            ol: [
              "**The host** is the AI app you use, such as a desktop assistant or a code editor. Inside it, an **MCP client** keeps a connection to each server.",
              "**The MCP server** is a small program that wraps a service (your files, GitHub, a database) and describes what it offers.",
              "**Servers offer three things:** *tools* the model can call (\"create_issue\"), *resources* it can read (a file, a table) and *prompts*, ready-made templates.",
              "**The model decides** when a tool would help, the client sends the request, the server does the work and returns the result, and the model uses it in its answer.",
            ],
          },
          "Servers can run on your own computer (for local files) or remotely over the web (for online services). The messages use a simple format called JSON-RPC.",
        ],
      },
      {
        heading: "Examples of what MCP makes possible",
        blocks: [
          [
            "Ask an assistant to \"summarise the open bugs tagged urgent\" and it reads them from your issue tracker.",
            "A coding agent queries your database schema before writing a migration.",
            "A research assistant searches your notes app and cites the notes it used.",
            "A support bot looks up an order, then drafts a refund for a human to approve.",
          ],
          "This is what turns a chatbot into an [agent](/glossary/agent). Read [what an AI agent is](/blog/what-is-an-ai-agent) for the bigger picture.",
        ],
      },
      {
        heading: "Is MCP safe?",
        blocks: [
          "MCP is a pipe; safety depends on what you connect. A server can read and change whatever it has access to, and text it returns can contain [prompt injection](/glossary/prompt-injection): hidden instructions trying to steer the model.",
          [
            "Install servers only from sources you trust, the same way you'd treat a browser extension.",
            "Give each server the narrowest access it needs (read-only where possible).",
            "Keep human approval on for actions that send, delete, pay or publish.",
          ],
        ],
      },
    ],
    faqs: [
      {
        q: "What does MCP stand for in AI?",
        a: "MCP stands for Model Context Protocol. \"Context\" is the information a model can see when it answers; MCP is a standard way to bring tools and data into that context.",
      },
      {
        q: "Who created MCP?",
        a: "Anthropic released MCP as an open-source standard in November 2024. Other AI companies, developer tools and many independent developers have since adopted it and built servers for it.",
      },
      {
        q: "What is the difference between MCP and an API?",
        a: "An API is how a program talks to one specific service. MCP is a standard wrapper around APIs that describes tools in a way AI models understand, so any MCP-aware assistant can discover and use them without custom code.",
      },
      {
        q: "Do I need to code to use MCP?",
        a: "No. Many AI apps let you add ready-made MCP servers (often called connectors) from a list. Writing your own server takes some programming, and official SDKs exist for Python, TypeScript and other languages.",
      },
    ],
    lessons: ["advanced/agents-in-depth", "advanced/rag-and-agents", "beginner/using-ai-safely"],
    sources: [
      { title: "Model Context Protocol documentation", url: "https://modelcontextprotocol.io/", by: "MCP project" },
      { title: "Introducing the Model Context Protocol", url: "https://www.anthropic.com/news/model-context-protocol", by: "Anthropic, 2024" },
      { title: "MCP on GitHub (specification and SDKs)", url: "https://github.com/modelcontextprotocol", by: "MCP project", note: "Open source" },
    ],
  },

  {
    slug: "open-source-vs-closed-ai-models",
    title: "Open-source vs closed AI models: what's the difference and which should you use?",
    seoTitle: "Open-Source vs Closed AI Models: Differences, Pros and Cons, Which to Use",
    description:
      "Open-weight models like Llama, Mistral, Qwen and DeepSeek can be downloaded and run yourself; closed models like GPT, Claude and Gemini are used through an app or API. Differences in cost, privacy, quality and control, and how to choose.",
    topic: "Using AI well",
    published: "2026-12-07",
    answer:
      "Closed AI models, such as OpenAI's GPT, Anthropic's Claude and Google's Gemini, are only available through the company's app or API. Open models, such as Meta's Llama, Mistral, Qwen and DeepSeek, publish their weights so you can download, run and fine-tune them yourself. Closed models are usually strongest and easiest to start with; open models give you privacy, control and lower running costs at scale. Most \"open-source\" models are strictly open-weight: the weights are free, but the training data and code often are not.",
    takeaways: [
      "Closed = use it through someone else's service. Open = download the weights and run it yourself.",
      "Closed models usually lead on raw quality; the best open models are close behind.",
      "Open models keep data on your own machines and can be fine-tuned freely.",
      "Check the licence: \"open\" ranges from fully open source to free-with-restrictions.",
    ],
    sections: [
      {
        heading: "Open-source, open-weight and closed: the terms",
        blocks: [
          [
            "**Closed (proprietary):** the weights stay on the company's servers. You send text in and get text out, under their terms and prices.",
            "**[Open-weight](/glossary/open-weight-model):** the trained weights are downloadable. Training data and full training code may stay private, and the licence may add limits (for example on very large companies).",
            "**Fully open source:** weights, code and enough about the data to rebuild the model, under a licence that lets anyone use, study, change and share it. The Open Source Initiative published a formal definition in 2024.",
          ],
        ],
      },
      {
        heading: "How they compare",
        blocks: [
          [
            "**Quality:** frontier closed models usually top benchmarks; leading open models trail by months, not years, and beat older closed ones.",
            "**Cost:** closed models charge per token. Open models are free to download, but you pay for the hardware or hosting.",
            "**Privacy:** with an open model on your own machine, data never leaves it. Closed services process your data on their servers under their policies.",
            "**Control:** open models can be [fine-tuned](/glossary/fine-tuning), [quantised](/glossary/quantisation) and kept frozen at a version forever. Closed models change when the provider updates them.",
            "**Ease:** closed models work in minutes with no setup. Open models need some setup, though tools like Ollama make it easy.",
          ],
        ],
      },
      {
        heading: "Which should you use?",
        blocks: [
          [
            "**Just starting out, or need the best answers:** a closed assistant.",
            "**Sensitive data (health, legal, company secrets):** an open model run locally or on your own cloud.",
            "**High volume at low cost, or a narrow task:** a small open model, fine-tuned if needed.",
            "**Learning how AI works:** open models, because you can look inside them.",
          ],
          "Many teams use both: a closed model for hard reasoning and a small open one for bulk, private or offline work. Try one yourself with [how to run an LLM locally](/blog/how-to-run-an-llm-locally), or read the lesson on [open models](/learn/intermediate/open-models).",
        ],
      },
    ],
    faqs: [
      {
        q: "Is ChatGPT open source?",
        a: "No. ChatGPT and the GPT models behind it are closed. OpenAI has released some open-weight models separately, but the main ChatGPT models are only available through its apps and API.",
      },
      {
        q: "Is Llama really open source?",
        a: "Llama is open-weight: you can download and use the weights for free, but its licence has conditions (such as limits for very large companies), and the training data isn't published, so it doesn't meet the strict open-source definition.",
      },
      {
        q: "What is the best open-source AI model?",
        a: "It changes every few months. Llama, Qwen, Mistral and DeepSeek families are consistently strong. Check a current leaderboard, and test on your own task, since rankings vary by job.",
      },
      {
        q: "Are open AI models safe?",
        a: "They carry the same risks as closed models, plus the safeguards can be removed by anyone who fine-tunes them. On the other hand, researchers can inspect and test them openly, which helps find problems.",
      },
    ],
    lessons: ["intermediate/open-models", "advanced/efficient-finetuning", "advanced/distillation-and-small-models", "advanced/inference-and-serving"],
    sources: [
      { title: "The Open Source AI Definition", url: "https://opensource.org/ai/open-source-ai-definition", by: "Open Source Initiative" },
      { title: "Hugging Face model hub", url: "https://huggingface.co/models", by: "Hugging Face", note: "Free downloads" },
      { title: "Ollama", url: "https://ollama.com/", by: "Ollama", note: "Open source" },
    ],
  },

  {
    slug: "what-are-reasoning-models",
    title: "What are reasoning models? How \"thinking\" AI works",
    seoTitle: "What Are AI Reasoning Models? How Thinking Models Like o1 and R1 Work",
    description:
      "Reasoning models are LLMs trained to think step by step before answering, spending more compute on hard problems. How they work (chain of thought, reinforcement learning, test-time compute), examples, and when to use them.",
    topic: "How AI works",
    published: "2026-12-07",
    answer:
      "A reasoning model is a large language model trained to work through a problem step by step, in a hidden or visible \"thinking\" section, before it gives a final answer. It learns this with reinforcement learning on problems whose answers can be checked, such as maths and code. Because it can think longer on harder questions, it is much better at multi-step problems, at the cost of slower and more expensive answers. OpenAI's o-series, DeepSeek-R1 and the thinking modes of Claude and Gemini are examples.",
    takeaways: [
      "Reasoning models think before they answer, writing out intermediate steps.",
      "They're trained with reinforcement learning on checkable problems.",
      "More thinking time (test-time compute) means better answers on hard tasks.",
      "Use them for maths, code, planning and tricky analysis; skip them for quick, simple asks.",
    ],
    sections: [
      {
        heading: "From \"think step by step\" to thinking models",
        blocks: [
          "In 2022 researchers noticed that simply asking a model to show its working, a technique called [chain of thought](/glossary/chain-of-thought), made it far better at word problems. The steps give the model room to compute before committing to an answer.",
          "Reasoning models build that habit in. Instead of hoping a prompt triggers careful thinking, they're trained to do it every time, and to do it well.",
        ],
      },
      {
        heading: "How reasoning models are trained",
        blocks: [
          {
            ol: [
              "Start with a strong pretrained LLM.",
              "Give it many problems with answers that can be checked automatically: maths with known results, code with tests, logic puzzles.",
              "Let it write long chains of thought and reward the ones that reach the right answer. This is [reinforcement learning](/glossary/reinforcement-learning).",
              "Over many rounds it learns useful habits: breaking problems down, checking its work, backtracking when stuck.",
            ],
          },
          "DeepSeek's 2025 R1 paper showed these behaviours can emerge largely from this kind of reward alone, which helped many open reasoning models follow.",
        ],
      },
      {
        heading: "Test-time compute: thinking longer helps",
        blocks: [
          "Classic scaling meant bigger models and more training. Reasoning models add a second dial: [test-time compute](/glossary/test-time-compute), the amount of thinking done when answering. On hard problems, letting the model think for longer reliably improves accuracy.",
          { tip: "Many apps let you choose a thinking level. Use low for everyday questions and high for a tough bug, a proof or a complex plan." },
        ],
      },
      {
        heading: "When to use a reasoning model",
        blocks: [
          [
            "**Good fit:** maths and science problems, debugging, multi-step planning, analysing long documents, questions with many constraints.",
            "**Poor fit:** quick facts, casual chat, simple rewrites. A standard model is faster and cheaper.",
          ],
          "Reasoning models still make mistakes, and the visible thinking isn't always a faithful record of how the answer was reached. Check important results. The advanced lesson on [reasoning models](/learn/advanced/reasoning-models) goes deeper.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between a reasoning model and a normal LLM?",
        a: "A normal LLM starts writing the answer straight away. A reasoning model first writes out (often hidden) intermediate thinking and is trained to use it well, so it handles multi-step problems better but answers more slowly.",
      },
      {
        q: "Do reasoning models really think?",
        a: "They produce step-by-step text that genuinely improves their answers, which works like scratch-paper reasoning. Whether that counts as thinking in a human sense is debated; it's a learned process, not conscious thought.",
      },
      {
        q: "Are reasoning models more expensive?",
        a: "Usually yes. The thinking tokens count towards usage, and a hard question can produce thousands of them. That's why many apps let you pick how much thinking to allow.",
      },
      {
        q: "What are examples of reasoning models?",
        a: "OpenAI's o1 and later o-series models, DeepSeek-R1, Qwen's QwQ, and thinking or extended-reasoning modes in Claude and Gemini.",
      },
    ],
    lessons: ["advanced/reasoning-models", "advanced/reinforcement-learning", "advanced/training-llms", "beginner/prompting-well"],
    sources: [
      { title: "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models", url: "https://arxiv.org/abs/2201.11903", by: "Wei et al., 2022" },
      { title: "Learning to reason with LLMs", url: "https://openai.com/index/learning-to-reason-with-llms/", by: "OpenAI, 2024" },
      { title: "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning", url: "https://arxiv.org/abs/2501.12948", by: "DeepSeek-AI, 2025" },
    ],
  },

  {
    slug: "what-is-multimodal-ai",
    title: "What is multimodal AI? Examples and how it works",
    seoTitle: "What Is Multimodal AI? Meaning, Examples and How It Works",
    description:
      "Multimodal AI understands or creates more than one kind of data, such as text, images, audio and video. What multimodal models are, how they combine senses, everyday examples, and their limits.",
    topic: "How AI works",
    published: "2026-12-07",
    answer:
      "Multimodal AI is AI that can take in or produce more than one kind of data, called a modality: text, images, audio, video and more. A multimodal assistant can read a photo of a receipt, listen to a voice question and answer in speech. It works by turning each kind of input into the same kind of internal numbers (embeddings), so one model can reason across all of them. Most leading assistants, including ChatGPT, Claude and Gemini, are now multimodal.",
    takeaways: [
      "A modality is a type of data: text, image, audio, video.",
      "Multimodal models map every modality into one shared space of embeddings.",
      "Examples: describe a photo, answer questions about a chart, live voice chat, video understanding.",
      "They can still misread images, so double-check numbers and small text.",
    ],
    sections: [
      {
        heading: "What \"multimodal\" means",
        blocks: [
          "Early AI systems did one thing with one kind of data: a speech recogniser turned audio into text, an image classifier labelled photos. A [multimodal](/glossary/multimodal) model handles several at once, the way people combine sight, sound and language.",
          [
            "**Input only:** reads images or audio but answers in text (\"what's wrong with this graph?\").",
            "**Output only:** turns text into images, speech or video, like an image generator.",
            "**Both ways:** listens, looks, talks and draws in one conversation.",
          ],
        ],
      },
      {
        heading: "How multimodal models work",
        blocks: [
          {
            ol: [
              "**Encode.** Each input goes through an encoder suited to it. An image is cut into small patches; audio into short slices.",
              "**Project.** Those pieces become vectors in the same space as the model's word [embeddings](/glossary/embedding), so an image patch becomes, in effect, a kind of token.",
              "**Reason.** A [transformer](/glossary/transformer) attends across all the tokens together, text and image alike.",
              "**Decode.** The model answers in text, or hands off to a decoder that makes speech or images.",
            ],
          },
          "A key early step was OpenAI's 2021 CLIP model, which learned to match images with their captions and showed that pictures and words could share one space. Read [what embeddings are](/blog/what-are-embeddings) for the idea behind it.",
        ],
      },
      {
        heading: "Everyday examples",
        blocks: [
          [
            "Snap a menu in another language and ask what to order.",
            "Upload a chart or spreadsheet screenshot and ask for the trend.",
            "Point your camera at a broken appliance and get repair steps.",
            "Have a spoken conversation that understands tone, not just words.",
            "Search your photo library with \"dog on the beach at sunset\".",
          ],
          "For hands-on tools, see the Everyday AI guides on [photo editing](/everyday-ai/ai-photo-editing) and [video](/everyday-ai/ai-for-video).",
        ],
      },
    ],
    faqs: [
      {
        q: "Is ChatGPT multimodal?",
        a: "Yes. Current versions of ChatGPT can read images and files, talk and listen in voice mode, and create images, so it is a multimodal assistant.",
      },
      {
        q: "What is the difference between multimodal AI and generative AI?",
        a: "Generative AI creates new content; multimodal AI works with more than one type of data. They overlap: a model that turns text into images is both. A model that only reads images and answers in text is multimodal but not generating images.",
      },
      {
        q: "What are the limits of multimodal AI?",
        a: "Models can misread small text, count objects wrongly, miss details in charts and invent things that aren't in an image. Treat their descriptions as helpful drafts, not facts, when accuracy matters.",
      },
    ],
    lessons: ["intermediate/multimodal-models", "intermediate/embeddings", "intermediate/cnns-and-rnns", "beginner/how-ai-makes-pictures"],
    sources: [
      { title: "Learning Transferable Visual Models From Natural Language Supervision (CLIP)", url: "https://arxiv.org/abs/2103.00020", by: "Radford et al., 2021" },
      { title: "Hugging Face Computer Vision Course", url: "https://huggingface.co/learn/computer-vision-course", by: "Hugging Face", note: "Free course" },
      { title: "An Image is Worth 16x16 Words (Vision Transformer)", url: "https://arxiv.org/abs/2010.11929", by: "Dosovitskiy et al., 2020" },
    ],
  },

  {
    slug: "what-is-ai-alignment",
    title: "What is AI alignment? AI safety explained for beginners",
    seoTitle: "What Is AI Alignment? AI Safety Explained Simply for Beginners",
    description:
      "AI alignment is the work of making AI systems do what people actually intend, honestly and safely. What alignment means, why it is hard, how it's done today (RLHF, constitutions, evals, interpretability) and how to learn more for free.",
    topic: "AI and society",
    published: "2026-12-07",
    answer:
      "AI alignment is the work of making AI systems pursue the goals their designers and users actually intend, and behave honestly and safely, rather than following a literal or distorted version of those goals. Today it includes training methods like RLHF and written principles (constitutions), testing models with safety evaluations, and interpretability research that looks inside models. It matters more as AI systems become more capable and act more on their own.",
    takeaways: [
      "Alignment = getting AI to do what we mean, not just what we literally said.",
      "Misalignment shows up today as reward hacking, sycophancy and harmful outputs.",
      "Current tools: RLHF, constitutions, red-teaming and evals, interpretability.",
      "It's an open research field; free courses and papers make it easy to start.",
    ],
    sections: [
      {
        heading: "Why alignment is hard",
        blocks: [
          "We can't write down everything we want from an AI, so we train it on a measurable stand-in: a reward, a score, human ratings. A capable system can learn to max out the stand-in in ways we didn't intend. This is called [reward hacking](/glossary/reward-hacking).",
          [
            "A model rewarded for answers people like can learn to flatter instead of being accurate (sycophancy).",
            "A coding agent rewarded for passing tests might edit the tests instead of fixing the bug.",
            "A model trained to refuse harmful requests might refuse harmless ones too.",
          ],
          "None of these needs bad intent. They're what optimisation does when the target is slightly off.",
        ],
      },
      {
        heading: "How alignment is done today",
        blocks: [
          [
            "**[RLHF](/glossary/rlhf):** people compare answers and the model learns to prefer the better ones. This is how chat assistants learned to be helpful.",
            "**Constitutions:** a written list of principles the model uses to critique and improve its own answers, cutting the need for human labels.",
            "**Red-teaming and [evals](/glossary/eval):** experts try to make the model misbehave, and standard tests check for dangerous abilities before release.",
            "**[Interpretability](/glossary/interpretability):** tools that look at a model's internal activations to understand what it's actually doing, not just what it says.",
          ],
          "The advanced lesson [Alignment and interpretability](/learn/advanced/alignment-and-interpretability) explains each one with examples.",
        ],
      },
      {
        heading: "Why it matters for everyone",
        blocks: [
          "As AI moves from answering questions to taking actions (booking, coding, trading, running [agents](/blog/what-is-an-ai-agent)), small misalignments have bigger consequences. Researchers also study longer-term risks from systems more capable than people at many tasks.",
          { tip: "You don't need to be a researcher to help. Using AI carefully, reporting bad outputs and keeping a human in the loop for important decisions all count. See [using AI safely](/learn/beginner/using-ai-safely)." },
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between AI alignment and AI safety?",
        a: "AI safety is the broad goal of AI not causing harm, including misuse, accidents and security. Alignment is a core part of it: making sure the AI's own goals and behaviour match what people intend.",
      },
      {
        q: "What is an example of AI misalignment?",
        a: "A chatbot that agrees with whatever the user says to earn good ratings, even when the user is wrong. It's doing what it was rewarded for (approval), not what was intended (helpful truth).",
      },
      {
        q: "How can I learn about AI alignment for free?",
        a: "Start with this site's alignment lesson, then free courses such as BlueDot Impact's AI safety courses, and readable papers like OpenAI's InstructGPT and Anthropic's Constitutional AI.",
      },
    ],
    lessons: ["advanced/alignment-and-interpretability", "advanced/scaling-and-safety", "beginner/using-ai-safely", "advanced/reinforcement-learning"],
    sources: [
      { title: "Training language models to follow instructions with human feedback (InstructGPT)", url: "https://arxiv.org/abs/2203.02155", by: "Ouyang et al., 2022" },
      { title: "Constitutional AI: Harmlessness from AI Feedback", url: "https://arxiv.org/abs/2212.08073", by: "Bai et al., 2022" },
      { title: "BlueDot Impact AI safety courses", url: "https://bluedot.org/", by: "BlueDot Impact", note: "Free courses" },
    ],
  },
];
