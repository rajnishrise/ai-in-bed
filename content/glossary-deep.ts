/**
 * Full explanations for the glossary terms that get their own indexed page.
 * Every other term stays on /glossary and its own page is noindex (thin pages hurt search and AdSense).
 * To promote a term, add an entry here (aim for 400+ words of original writing) and it is indexed again.
 * Keyed by the exact term in content/glossary.ts.
 */
export type DeepSection = { h: string; p: string[] };
export type TermDeep = { sections: DeepSection[]; updated: string };

const U = "2026-12-08";

export const termDeep: Record<string, TermDeep> = {
  Agent: {
    updated: U,
    sections: [
      {
        h: "How an AI agent works",
        p: [
          "Most agents run the same simple loop. The model reads the goal and everything that has happened so far, then picks one next action: search the web, run some code, open a file, call an app's API, or stop and answer. A small program around the model carries out that action and pastes the result back into the conversation. The model reads the result and decides again. The loop repeats until the goal is met, a step limit is hit, or the agent asks you for help.",
          "The model never touches your computer directly. It only writes text that says which tool to use and with what inputs. The program around it decides which tools exist and whether each call is allowed. That is why the same model can be a harmless chatbot in one app and a capable agent in another: the difference is the tools and permissions it is given.",
        ],
      },
      {
        h: "Where agents help, and where they struggle",
        p: [
          "Agents shine on jobs with many small, checkable steps: fixing a bug and running the tests, gathering facts from ten web pages into a table, or filling in the same form for a list of people. Each step gives feedback, so mistakes can be noticed and corrected.",
          "They struggle when one early wrong guess quietly spoils everything after it, when the goal is vague, or when a step cannot be undone. Long tasks also cost more, because every loop sends the whole history back through the model. A good rule is to let agents act freely where mistakes are cheap and reversible, and to ask for your approval before anything that spends money, sends messages or deletes data.",
        ],
      },
      {
        h: "Common mix-ups",
        p: [
          "An agent is not a different kind of model. It is usually an ordinary LLM placed inside a loop with tools. \"Agentic\" also describes a spectrum rather than a yes-or-no: a chatbot that can search the web once is slightly agentic, and a coding assistant that plans, edits, tests and retries for an hour is very agentic. Our comparison of agentic and generative AI walks through the difference with examples.",
        ],
      },
    ],
  },

  LLM: {
    updated: U,
    sections: [
      {
        h: "How a large language model works",
        p: [
          "An LLM does one thing: given some text, it predicts which token is likely to come next. It writes a whole answer by repeating that step, adding one token at a time and feeding its own output back in. Everything else people notice, from answering questions to writing code, comes out of getting very good at that single prediction.",
          "It gets good by training on a huge amount of text, often trillions of tokens from books, websites and code. During training the model guesses the next token, is told the right one, and nudges its billions of parameters so the right answer becomes a little more likely. After that pre-training, companies fine-tune the model on examples of helpful conversations and use human feedback (RLHF) so it follows instructions and declines harmful requests.",
        ],
      },
      {
        h: "What \"large\" means",
        p: [
          "Large refers to the number of parameters, the adjustable numbers inside the model, and to the amount of training data. Small open models have a few billion parameters and can run on a laptop. The biggest commercial models are much larger and run on racks of specialised chips. More size generally brings broader knowledge and better reasoning, but also higher cost and slower answers, which is why many apps use a small model for easy work and a large one only when needed.",
        ],
      },
      {
        h: "Limits worth knowing",
        p: [
          "An LLM has no built-in way to check facts, so it can hallucinate confident but wrong answers. Its knowledge stops at its training cut-off unless an app gives it search or documents (that is what RAG does). It can only see what fits in its context window, so very long chats can make it forget the start. And it does not remember you between chats unless the app stores notes for it. Knowing these limits is most of what it takes to use an LLM well.",
        ],
      },
      {
        h: "Try it yourself",
        p: [
          "Ask the same question to two different chatbots, then ask each one, \"How confident are you, and what could be wrong in that answer?\" Next, paste a short source text and ask the same question again, telling it to answer only from that text. Comparing the three answers shows the difference between what a model remembers, how it hedges, and how much better it does when given the facts.",
        ],
      },
    ],
  },

  Token: {
    updated: U,
    sections: [
      {
        h: "Why language models use tokens",
        p: [
          "Computers need text as numbers. Giving every possible word its own number fails on new words, typos and names, and using single letters makes texts far too long. Tokens sit in between. A tokeniser learns a fixed vocabulary, often 50,000 to 200,000 pieces, made of common words, common word parts and single characters. Any text can then be broken into those pieces, and each piece becomes one number the model can read.",
          "Common words like \"the\" or \"house\" are usually one token. Rare or long words are split into several pieces, and spaces and punctuation are often part of a token too. In English, one token is roughly three quarters of a word, so 1,000 tokens is about 750 words. Other languages, code and numbers usually need more tokens for the same meaning.",
        ],
      },
      {
        h: "Why tokens matter to you",
        p: [
          "Almost everything about using an AI model is counted in tokens. Paid APIs charge per million tokens in and out. The context window, how much a model can read at once, is measured in tokens. Speed is often quoted in tokens per second. If a long document will not fit, or a bill is higher than expected, counting tokens is the first thing to check.",
          "Tokens also explain some odd mistakes. Because a model sees \"strawberry\" as a couple of chunks rather than ten letters, counting letters or reversing a word can trip it up. It is not that the model cannot reason; it simply never saw the individual letters.",
        ],
      },
      {
        h: "A quick way to see tokens",
        p: [
          "Most AI providers publish a free tokeniser page where you can paste text and watch it split into coloured pieces. Trying a sentence in English, then in another language, then a line of code, is the fastest way to build an intuition for cost and length.",
        ],
      },
      {
        h: "Try it yourself",
        p: [
          "Paste the same paragraph into a tokeniser in English and then translated into another language you know, and compare the counts. Then try a line of code and a long number. You will see why some languages and some kinds of text cost more and fill the context window faster, which matters when you pay per token or work with long documents.",
        ],
      },
    ],
  },

  Transformer: {
    updated: U,
    sections: [
      {
        h: "How a transformer works",
        p: [
          "A transformer turns each token of the input into an embedding, a list of numbers, and then passes all of them through a stack of identical layers. Each layer has two parts. First, attention lets every token look at the other tokens and pull in the information it needs: in \"the cat sat because it was tired\", attention helps \"it\" pick up meaning from \"cat\". Second, a small feed-forward network processes each token on its own to refine what it represents. After dozens of layers, the final numbers are turned into a prediction, such as the next token.",
          "Because attention looks at all tokens at once, transformers do not have to read text strictly left to right the way older recurrent networks did. That makes training highly parallel on modern chips, which is the main reason they could be scaled up to today's huge models.",
        ],
      },
      {
        h: "Where the idea came from",
        p: [
          "The transformer was introduced in the 2017 research paper \"Attention Is All You Need\" by a team at Google, originally for machine translation. Within a few years it replaced most other designs in language tasks, and the GPT, Claude, Gemini and Llama families are all built on it. Variants now handle images (vision transformers), audio and video too.",
        ],
      },
      {
        h: "Strengths and costs",
        p: [
          "Transformers are flexible and scale well: more data, more parameters and more compute have reliably produced better models. Their main cost is that plain attention compares every token with every other token, so doubling the input length roughly quadruples that part of the work. Much current research, including tricks like the KV cache and mixture of experts, is about making transformers cheaper to run on long inputs rather than replacing them. Alternatives such as state-space models exist, but in 2026 most leading models are still transformers or hybrids that keep attention at their core.",
        ],
      },
      {
        h: "Try it yourself",
        p: [
          "In any chatbot, type a sentence with a pronoun, such as \"The trophy didn't fit in the suitcase because it was too big\", and ask the model what \"it\" refers to. Then change \"big\" to \"small\" and ask again. Resolving that kind of reference from the surrounding words is exactly the job attention layers do. Our free advanced lesson on transformers draws each step of the process.",
        ],
      },
    ],
  },

  Hallucination: {
    updated: U,
    sections: [
      {
        h: "Why AI models hallucinate",
        p: [
          "A language model writes by predicting likely next words, not by looking facts up. When it knows a topic well, the likely words are usually the true ones. When it does not, the most likely-sounding continuation can be a made-up date, a fake quote or a book that does not exist, written in the same confident tone as everything else. The model has no built-in signal that says \"I am guessing now\".",
          "Training can make this worse: if models are rewarded for always giving an answer, guessing scores better than saying \"I don't know\". Newer models are trained to admit uncertainty more often, but none are free of hallucinations.",
        ],
      },
      {
        h: "When to be most careful",
        p: [
          "Hallucinations are most common with specific details: exact numbers, dates, citations, URLs, legal cases, quotes, and facts about less famous people or recent events after the model's training cut-off. They are also common when a question contains a false premise, such as asking for a summary of a paper that was never written. General explanations of well-known ideas are much more reliable.",
        ],
      },
      {
        h: "How to reduce them",
        p: [
          "Give the model the source. Pasting a document, or using a tool with web search or RAG, lets it quote real text instead of recalling from memory. Ask it to cite where each claim comes from, then open the sources. Tell it that \"I'm not sure\" is an acceptable answer. For anything that matters, such as health, money, law or something you will publish, check the key facts yourself. A useful habit is to treat an AI answer like a first draft from a smart but overconfident colleague: helpful, fast, and worth verifying.",
          "Developers measure hallucination rates with evals, test sets of questions with known answers, and track them as models change. If you build on AI, adding a quick check step, like a second prompt that asks whether each claim is supported by the provided text, catches many errors cheaply.",
        ],
      },
      {
        h: "Try it yourself",
        p: [
          "Ask a chatbot for three books or research papers on a niche topic, with authors and years, then search for each one. Next, ask the same question with web search turned on, or paste a real reading list and ask it to choose from that. The difference between the two sets of answers is the clearest way to see hallucination, and the fix, for yourself.",
        ],
      },
    ],
  },

  Prompt: {
    updated: U,
    sections: [
      {
        h: "What goes into a good prompt",
        p: [
          "A prompt is everything the model reads before it answers. The model cannot see your screen or read your mind, so anything you leave out it has to guess. Good prompts usually cover four things: the task (what you want done), the context (who it is for, background facts, the document to work from), the format (a table, three bullet points, under 100 words) and any constraints (tone, things to avoid). Writing those down takes a minute and often saves several rounds of fixing.",
          "Examples are powerful. Showing one or two samples of the output you want, called few-shot prompting, often works better than describing it. If you want the model to think through a tricky problem, asking it to reason step by step before giving a final answer can help too.",
        ],
      },
      {
        h: "System prompts and user prompts",
        p: [
          "Apps built on AI usually add a hidden system prompt before your message. It sets the assistant's role, rules and tone, for example \"You are a helpful support agent for a bank; never give investment advice\". Your message is the user prompt. The model reads both together, which is why the same model behaves differently in different apps.",
        ],
      },
      {
        h: "Common mistakes",
        p: [
          "The most common mistake is being too short: \"write an email\" gives a generic email, while \"write a polite two-paragraph email to my landlord asking to fix the boiler by Friday\" gives a usable one. The second is asking for too much at once; splitting a big job into steps gives better results. The third is not iterating: if the first answer is off, say exactly what to change rather than starting over.",
          "Finally, prompts are text the model treats as instructions, which is also a risk. Hidden instructions inside a web page or document can hijack an AI tool, a problem called prompt injection. Our free beginner lesson on prompting walks through these ideas with practice examples.",
        ],
      },
      {
        h: "Try it yourself",
        p: [
          "Take one task you do often, such as replying to a type of email, and write the shortest possible prompt for it. Then rewrite it with the four parts above: task, context, format and constraints, plus one example of a good reply. Run both and compare. Most people find the second version saves more time than any new tool, and you can reuse it every week.",
        ],
      },
    ],
  },

  "Machine learning": {
    updated: U,
    sections: [
      {
        h: "How machine learning works",
        p: [
          "In ordinary programming, a person writes the rules: if the email contains these words, mark it as spam. In machine learning, a person collects examples instead, such as thousands of emails already labelled spam or not spam, and a learning algorithm finds the rules itself. The result is a model: a function with many adjustable numbers, tuned so that its outputs match the examples as closely as possible.",
          "Training works by trial and correction. The model makes predictions, a loss function measures how wrong they are, and an optimiser such as gradient descent nudges the numbers to reduce that error. After many passes the model has captured patterns in the data. It is then tested on examples it has never seen, because doing well on new data is the whole point.",
        ],
      },
      {
        h: "The main kinds",
        p: [
          "Supervised learning learns from labelled examples and predicts a label or number: spam filters, house-price estimates, medical image screening. Unsupervised learning finds structure in unlabelled data, such as grouping customers with similar habits. Reinforcement learning learns by acting and receiving rewards, as in game-playing programs and robot control. Modern language models mix these: they learn from raw text first, then are tuned with labelled examples and human feedback.",
        ],
      },
      {
        h: "Machine learning, AI and deep learning",
        p: [
          "Artificial intelligence is the broad goal of making machines do tasks that seem to need intelligence. Machine learning is the most successful way of getting there today. Deep learning is a part of machine learning that uses neural networks with many layers, and it powers image recognition, speech and chatbots. Plenty of useful machine learning is not deep: decision trees and simple regression still run much of the world's fraud detection, forecasting and pricing because they are fast, cheap and easy to explain.",
          "The biggest practical lesson is that a model is only as good as its data. Biased, outdated or messy examples produce biased, outdated or messy predictions, however clever the algorithm.",
        ],
      },
      {
        h: "Try it yourself",
        p: [
          "Write down one decision you make by rule of thumb, such as whether an email needs a reply today. List ten past examples and what you decided. Notice which details you actually used. That is the core of machine learning: examples, features and a decision, and it shows why good, representative examples matter more than any particular algorithm. Our beginner lesson on how machines learn walks through the same idea with pictures.",
        ],
      },
    ],
  },

  "Neural network": {
    updated: U,
    sections: [
      {
        h: "How a neural network works",
        p: [
          "A neural network is made of simple units, often called neurons, arranged in layers. Each neuron takes numbers from the layer before, multiplies each by a weight, adds them up, and passes the total through an activation function, a small rule that lets the network represent curves and not just straight lines. The first layer receives the input, such as the pixels of an image. The last layer gives the output, such as how likely the image is to show each digit from 0 to 9. The layers in between are called hidden layers.",
          "A single neuron can only draw a simple dividing line. Stacking many of them lets the network build up complex ideas from simple ones: early layers in an image network detect edges, middle layers combine edges into shapes, and later layers recognise whole objects.",
        ],
      },
      {
        h: "How it learns",
        p: [
          "At first the weights are random and the outputs are nonsense. During training, the network makes a prediction, a loss function scores the error, and backpropagation works out how much each weight contributed to that error. Gradient descent then adjusts every weight slightly in the direction that reduces the error. Repeating this over many examples slowly turns random weights into useful ones. You can watch a tiny network do this on our draw-a-digit demo, which runs entirely in your browser.",
        ],
      },
      {
        h: "How \"brain-like\" are they?",
        p: [
          "The name comes from a loose analogy with brain cells, and the first artificial neuron was proposed in 1943 as a model of how real neurons might compute. Modern networks are very different from brains, though. They learn with calculus rather than biology, need far more examples than a child, and use much more energy. It is more accurate to think of a neural network as a very flexible mathematical function that can be tuned with data.",
          "Different shapes of network suit different data: convolutional networks (CNNs) for images, transformers for text and much else. A network with many layers is called a deep network, which is where the term deep learning comes from.",
        ],
      },
    ],
  },

  "Generative AI": {
    updated: U,
    sections: [
      {
        h: "How generative AI creates things",
        p: [
          "Generative models learn the patterns in huge collections of examples, then produce new examples that follow those patterns. Text models like ChatGPT and Claude do it by predicting one token at a time. Most image and video models use diffusion: they start with random noise and remove it step by step, guided by your text description, until a picture appears. Music and voice models use similar ideas on sound.",
          "The output is new, in the sense that the exact text or image did not exist before, but it is built from patterns learned in training. That is why generative AI is good at familiar styles and formats and weaker at things truly unlike its training data.",
        ],
      },
      {
        h: "What people use it for",
        p: [
          "Everyday uses include drafting and editing emails, summarising long documents, brainstorming, explaining code or writing it, translating, creating images for slides or social posts, and turning notes into study questions. In business it powers customer support assistants, search over company documents, and design mock-ups. Our Everyday AI guides cover many of these with free and open-source tool options.",
        ],
      },
      {
        h: "Risks and limits",
        p: [
          "Generative AI can sound sure while being wrong (hallucination), repeat biases from its training data, and produce convincing fakes, from fake reviews to deepfake videos. There are also open questions about copyright, both for the training data and for who owns the output, which differ by country and are still being settled in courts.",
          "A practical approach is to treat generative AI as a fast first-draft machine. Let it do the blank-page work, then you check facts, add judgement and take responsibility for the final result.",
        ],
      },
      {
        h: "Generative AI vs other AI",
        p: [
          "Much AI is not generative: a spam filter or a fraud detector classifies or predicts rather than creates. Generative AI is also different from agentic AI, where a model takes actions with tools toward a goal; an agent usually has a generative model at its core. See our comparisons of AI vs machine learning vs deep learning, and agentic vs generative AI.",
        ],
      },
      {
        h: "Try it yourself",
        p: [
          "Pick one small task from your week, such as a birthday message, a slide picture or a summary of a long email thread, and try it with a free generative AI tool. Then edit the result until you would be happy to put your name on it, and note what you changed. That list tells you what the tool is good at and where your own judgement is still needed.",
        ],
      },
    ],
  },

  "Context window": {
    updated: U,
    sections: [
      {
        h: "What fills the context window",
        p: [
          "Everything the model reads in one go counts toward the context window: the app's hidden system prompt, the whole conversation so far, any documents or web pages added, results from tools, and the answer being written. All of it is measured in tokens. When a chat or task gets longer than the window, the app has to drop or summarise older parts, which is why a model can \"forget\" something you said at the start of a long conversation.",
          "Windows have grown fast. Early ChatGPT could read about 4,000 tokens, roughly six pages. Many current models accept hundreds of thousands of tokens, and some a million or more, enough for several books or a large codebase.",
        ],
      },
      {
        h: "Bigger is not always better",
        p: [
          "A large window lets you paste a whole report and ask questions about it, but models do not pay equal attention to everything inside it. Details buried in the middle of a very long input are sometimes missed, an effect researchers call \"lost in the middle\". Long inputs also cost more, since you pay per token, and take longer to process.",
          "For big collections of documents, retrieval (RAG) often works better than stuffing everything in: the app finds the few most relevant passages and only those go into the window.",
        ],
      },
      {
        h: "Practical tips",
        p: [
          "Start a fresh chat when you switch topics, so old material does not crowd the window. Put the most important instructions at the start or the end of a long prompt. When working with long documents, ask the model to quote the passage it relied on so you can check it did not miss or invent something. And remember that the context window is short-term working memory only; once a chat ends, the model does not keep it unless the app saves notes.",
        ],
      },
      {
        h: "Try it yourself",
        p: [
          "Paste a long article into a chatbot and hide one odd sentence in the middle, such as \"The secret word is lantern.\" Then ask questions about the article, and finally ask for the secret word. Try it with the sentence near the start, the middle and the end. You will get a feel for how reliably your favourite model uses everything it is given, and why putting key instructions first or last helps.",
        ],
      },
    ],
  },

  RAG: {
    updated: U,
    sections: [
      {
        h: "How RAG works, step by step",
        p: [
          "First, the documents are prepared: they are split into short passages, and each passage is turned into an embedding, a list of numbers capturing its meaning, and stored in a search index or vector database. When a question comes in, it is turned into an embedding too, and the system finds the passages whose meaning is closest. Those passages are pasted into the prompt along with the question, and the language model writes an answer based on them, ideally citing which passage each point came from.",
          "Many systems mix meaning-based search with plain keyword search, and add a re-ranking step that double-checks which passages really answer the question. The quality of this retrieval step usually decides how good the final answer is.",
        ],
      },
      {
        h: "Why it is so widely used",
        p: [
          "RAG lets a general model answer from information it was never trained on: your company handbook, this week's prices, or a private set of research notes. Updating knowledge is as simple as adding a document to the index; no retraining is needed. It also makes answers checkable, because the sources can be shown next to the reply, and it reduces hallucinations, since the model is working from real text instead of memory.",
        ],
      },
      {
        h: "Where RAG goes wrong",
        p: [
          "If the right passage is not retrieved, the model either says it does not know or, worse, fills the gap with a guess. Common causes are chunks that are too small to carry context, tables and PDFs that are converted badly into text, and questions that need information spread across many documents. Teams improve RAG mostly by improving the data and the search, and by testing it with evals: a list of real questions with known good answers.",
          "RAG and fine-tuning solve different problems. RAG adds knowledge; fine-tuning changes behaviour and style. Our blog post on fine-tuning vs RAG explains when to choose each.",
        ],
      },
      {
        h: "Try it yourself",
        p: [
          "Many chat tools let you upload a PDF and ask questions about it, which is RAG in action. Upload a document you know well, then ask three questions: one answered in a single paragraph, one that needs two sections combined, and one the document does not answer. Check whether each reply cites the right place and whether it admits the third question is not covered.",
        ],
      },
    ],
  },

  "Fine-tuning": {
    updated: U,
    sections: [
      {
        h: "How fine-tuning works",
        p: [
          "A large model is first pre-trained on a huge general dataset, which teaches it language, facts and broad skills. Fine-tuning continues the training on a much smaller set of examples chosen for one purpose: say, a few thousand pairs of customer questions and ideal answers in your company's style. The model's parameters shift slightly so that it behaves more like those examples, while keeping most of what it already knew.",
          "Full fine-tuning updates every parameter, which needs a lot of memory for big models. Cheaper methods like LoRA freeze the original weights and train a small add-on instead, so a large model can be adapted on a single graphics card. Hosted AI services also offer fine-tuning where you upload examples and they handle the training.",
        ],
      },
      {
        h: "When fine-tuning is worth it",
        p: [
          "Fine-tuning is best for changing how a model behaves: a consistent tone or format, a narrow skill like extracting fields from invoices, or getting a small, cheap model to do one job as well as a large expensive one. It is usually not the best way to give a model new facts that change often; retrieval (RAG) handles that more cheaply and is easier to update. Many teams try careful prompting first, then RAG, and fine-tune only when those are not enough.",
        ],
      },
      {
        h: "Pitfalls",
        p: [
          "The examples matter more than anything. A few hundred clean, consistent, varied examples beat thousands of messy ones, and errors in the data are learned faithfully. Training too long on a small set causes overfitting: the model parrots its examples and gets worse at everything else, sometimes called catastrophic forgetting. Always keep a held-out set of examples to test on, and compare the fine-tuned model against the original with a good prompt; it is surprisingly common for the prompt to win.",
          "The chat models you use every day were themselves fine-tuned: after pre-training they were tuned on conversations and with human feedback (RLHF) to become helpful assistants.",
        ],
      },
      {
        h: "Try it yourself",
        p: [
          "Before fine-tuning anything, write ten examples of the input and the ideal output you want, then paste three of them into a prompt as examples and test the other seven. If results are already good, you may not need fine-tuning at all. If they are not, those ten examples are the start of your training set and your eval, so the time is never wasted.",
        ],
      },
    ],
  },

  Embedding: {
    updated: U,
    sections: [
      {
        h: "How embeddings capture meaning",
        p: [
          "An embedding model reads a piece of text, an image or another item and outputs a fixed-length list of numbers, often a few hundred to a few thousand of them. You can think of each list as a point on a map with that many directions. The model is trained so that items with similar meaning land close together: \"how do I reset my password\" and \"I forgot my login\" end up near each other even though they share almost no words, while \"password\" and \"pasta\" end up far apart.",
          "Closeness is usually measured with cosine similarity, which compares the direction two lists point in. A score near 1 means very similar meaning.",
        ],
      },
      {
        h: "What embeddings are used for",
        p: [
          "Semantic search is the most common use: embed every document once, embed each question, and return the documents closest to it. This is the retrieval step behind RAG. Recommendations work the same way, suggesting films or products whose embeddings sit near ones you liked. Embeddings also power duplicate detection, grouping similar support tickets (clustering), and spotting unusual items that sit far from everything else.",
          "Inside language models, every token is turned into an embedding before the transformer layers process it, so embeddings are also the very first step of how an LLM reads.",
        ],
      },
      {
        h: "Practical notes",
        p: [
          "Embeddings from different models cannot be mixed: if you switch embedding model, you must re-embed everything. Long documents are usually split into chunks of a few paragraphs, because one embedding for a whole book blurs its meaning. Embeddings also inherit the biases of their training data, so it is worth testing them on your own examples. Many good embedding models are open source and small enough to run on a laptop, which makes semantic search one of the cheapest AI features to build.",
        ],
      },
      {
        h: "Try it yourself",
        p: [
          "Many free embedding demos let you type a few sentences and see similarity scores between them. Try pairs that share meaning but not words, such as \"cheap flights\" and \"low-cost airfare\", and pairs that share words but not meaning, such as \"bank of a river\" and \"bank account\". Seeing which pairs score high is the quickest way to understand why semantic search finds things keyword search misses.",
        ],
      },
    ],
  },

  LoRA: {
    updated: U,
    sections: [
      {
        h: "How LoRA works",
        p: [
          "Fine-tuning normally changes every weight in a model, and a large model has billions of them. LoRA, short for Low-Rank Adaptation, starts from the observation that the change needed for a new task is usually simple, even if the model is huge. So instead of editing a big weight matrix directly, LoRA freezes it and learns the change as the product of two thin matrices. If the original matrix is 4,096 by 4,096 numbers, a LoRA update with rank 8 learns just 4,096 by 8 plus 8 by 4,096 numbers, under half a percent of the size.",
          "When the model runs, the small update is added to the frozen weights. It can be kept as a separate file, often only tens of megabytes, or merged into the model permanently.",
        ],
      },
      {
        h: "Why people like it",
        p: [
          "LoRA cuts the memory and cost of fine-tuning so much that adapting a large open-weight model becomes possible on one consumer graphics card. QLoRA goes further by loading the frozen base model in 4-bit quantised form while training the LoRA adapter. Because adapters are small and separate, you can keep many of them, one per customer, style or task, and swap them on top of the same base model. Image communities use LoRAs heavily to teach models a character, art style or product.",
        ],
      },
      {
        h: "Settings and trade-offs",
        p: [
          "The rank controls how much the adapter can learn: higher ranks can capture bigger changes but take more memory and are easier to overfit. Typical values are between 4 and 64. You also choose which layers get adapters; applying them to the attention layers is a common starting point. For most behaviour and style changes, LoRA matches full fine-tuning closely. For teaching very large amounts of new knowledge it can fall short, and, as with any fine-tuning, the quality of the training examples matters most.",
          "LoRA was introduced in a 2021 paper by researchers at Microsoft and is now supported by most open-source training libraries.",
        ],
      },
    ],
  },

  Quantisation: {
    updated: U,
    sections: [
      {
        h: "How quantisation works",
        p: [
          "A model's weights are normally stored as 16-bit or 32-bit numbers. Quantisation stores them with fewer bits, such as 8 or 4, by mapping the original values onto a smaller set of steps, a bit like rounding prices to the nearest ten pence. A 7-billion-parameter model needs about 14 GB in 16-bit form but roughly 4 GB at 4 bits, which is the difference between needing a data-centre chip and fitting on a laptop or phone.",
          "Smart schemes keep the most important numbers more precise, group weights into small blocks each with its own scale, and calibrate on sample data so the rounding hurts accuracy as little as possible.",
        ],
      },
      {
        h: "The trade-off",
        p: [
          "Fewer bits mean less memory, faster answers and lower energy use, but some loss of quality. In practice 8-bit is close to the original for most tasks, and good 4-bit versions lose only a little, while going down to 3 or 2 bits starts to cause noticeable mistakes. Larger models tend to survive heavy quantisation better than small ones, so a 4-bit large model often beats a full-precision small model of the same file size.",
        ],
      },
      {
        h: "Where you will meet it",
        p: [
          "If you run open-weight models yourself with tools like Ollama or llama.cpp, you will see file names such as Q4_K_M or Q8_0: these describe the quantisation level. A sensible default is a 4-bit or 5-bit version; try 8-bit if you have memory to spare and care about accuracy. Quantisation is also used behind the scenes by AI companies to serve models more cheaply, and during fine-tuning in methods like QLoRA.",
          "Quantisation is different from distillation, which trains a smaller model to imitate a larger one, and from pruning, which removes weights. They are often combined to make models small and fast. Our blog guide to running an LLM locally shows how to pick a quantised model for your computer.",
        ],
      },
      {
        h: "Try it yourself",
        p: [
          "If you have a laptop with at least 8 GB of memory, install a free local model runner such as Ollama, then download the same small open model at 4-bit and at 8-bit. Ask both the same five questions and time the answers. You will see the trade-off directly: the 4-bit version is smaller and faster, and on everyday questions the answers are usually close.",
        ],
      },
    ],
  },

  "Deep learning": {
    updated: U,
    sections: [
      {
        h: "What makes learning \"deep\"",
        p: [
          "Deep learning uses neural networks with many layers stacked on top of each other. Each layer turns its input into a slightly more useful description. In an image network, the first layers notice edges and colours, the middle layers combine them into textures and shapes, and the last layers recognise faces, cats or road signs. Nobody programs those steps: the network discovers them during training, given enough labelled examples and computing power.",
          "This ability to learn its own features is the big difference from older machine learning, where people had to design the features by hand, such as measuring the width of a letter to recognise handwriting.",
        ],
      },
      {
        h: "Why it took off after 2012",
        p: [
          "Neural networks are decades old, but three things came together around 2012: huge labelled datasets such as ImageNet, graphics cards that could do the necessary maths quickly, and better training tricks. That year a deep network called AlexNet won a major image-recognition contest by a wide margin. Speech recognition, translation and game-playing followed, and in 2017 the transformer design led to today's large language models.",
        ],
      },
      {
        h: "Strengths and costs",
        p: [
          "Deep learning is the best known approach for messy, unstructured data: images, audio, video and free text. It keeps improving as models and datasets grow. The costs are large data and compute needs, energy use, and models that are hard to explain, since it is difficult to say why a network with billions of weights made a particular decision. For neat tables of numbers, such as sales or sensor readings, simpler methods like gradient-boosted trees often match deep learning with a fraction of the cost.",
          "See how it fits with AI and machine learning in our comparison of AI vs machine learning vs deep learning.",
        ],
      },
      {
        h: "Try it yourself",
        p: [
          "Try our draw-a-digit demo: it runs a small neural network with two hidden layers in your browser and shows its confidence for each digit as you draw. Draw a digit badly on purpose, or draw a letter, and watch how it guesses. It is a tiny version of the same idea that powers image recognition and chatbots, small enough to see working.",
        ],
      },
    ],
  },

  Epoch: {
    updated: U,
    sections: [
      {
        h: "Epochs, batches and steps",
        p: [
          "Training data is rarely fed to a model all at once. It is split into small batches, say 32 or 256 examples each. The model looks at one batch, measures its error, and updates its weights: that is one step. When every batch has been used once, one epoch is complete. With 10,000 examples and a batch size of 100, one epoch is 100 steps. The data is usually shuffled between epochs so the model does not learn the order.",
        ],
      },
      {
        h: "How many epochs to train",
        p: [
          "Too few epochs and the model underfits: it has not seen the data enough to learn its patterns. Too many and it overfits: it starts memorising the training examples, including their noise, and gets worse on new data. The usual way to choose is to track the loss on a validation set after each epoch. Training loss keeps falling, but validation loss falls, flattens and then rises; the best point is just before it rises. Early stopping does this automatically by halting when validation loss has not improved for a few epochs.",
          "Small models on small datasets may train for tens or hundreds of epochs. Fine-tuning a large pre-trained model typically needs only one to five, because the model already knows a lot.",
        ],
      },
      {
        h: "Epochs in very large models",
        p: [
          "The largest language models are often trained for about one epoch, or even less, over their main dataset, because the data is so big that seeing it once is already expensive and repeating it adds little. Instead of counting epochs, these projects talk about the total number of tokens the model has seen. Epochs remain the everyday unit for most other machine learning, and you will see the word in almost every training log and tutorial.",
        ],
      },
      {
        h: "Try it yourself",
        p: [
          "In a free notebook tool such as Google Colab, train any small beginner example model, like the classic handwritten-digit tutorial, for twenty epochs and plot training and validation loss after each one. Then run it again with half the training data. With less data the two curves pull apart sooner, which is overfitting appearing in front of you, and shows why the right number of epochs depends on the data.",
        ],
      },
    ],
  },

  Classification: {
    updated: U,
    sections: [
      {
        h: "How classification works",
        p: [
          "A classification model learns from examples that already have the right label, such as emails marked spam or not spam, or X-rays marked healthy or showing pneumonia. It finds patterns linking the inputs to the labels, then predicts a label for new inputs. Most classifiers actually output a probability for each class, like 92% spam, and a threshold turns that into a decision.",
          "There are a few flavours. Binary classification has two classes. Multi-class picks one from many, such as which of ten digits is in an image. Multi-label allows several at once, such as tagging a photo with both \"beach\" and \"dog\".",
        ],
      },
      {
        h: "Measuring how good a classifier is",
        p: [
          "Accuracy, the share of predictions that are right, can mislead when one class is rare. If only 1 in 100 transactions is fraud, a model that always says \"not fraud\" is 99% accurate and useless. So people also look at precision (of the items flagged, how many were truly positive) and recall (of the true positives, how many were caught). Moving the threshold trades one for the other: a cancer screen favours high recall so it misses few cases, while a spam filter favours high precision so real mail is not lost.",
        ],
      },
      {
        h: "Common methods and pitfalls",
        p: [
          "Logistic regression, decision trees, random forests and gradient-boosted trees are popular for tables of data. Neural networks dominate for images, audio and text, and large language models can now classify text from a plain-language description with a few examples, no training needed.",
          "The usual pitfalls are biased or inconsistent labels, classes that are very unbalanced, and test data that does not look like real-world use. A classifier trained on photos from one hospital, for example, can fail at another hospital with different machines. Classification is different from regression, which predicts a number instead of a category.",
        ],
      },
      {
        h: "Try it yourself",
        p: [
          "Give a chatbot ten real customer messages, or ten emails from your inbox, and ask it to label each one as complaint, question or praise, with a one-line reason. Then label them yourself and count where you disagree. You have just run a tiny classification eval, and the disagreements usually show that the hardest part is defining the categories clearly, not the model.",
        ],
      },
    ],
  },

  Eval: {
    updated: U,
    sections: [
      {
        h: "What an eval looks like",
        p: [
          "At its simplest, an eval is a list of inputs, the expected or acceptable outputs, and a way to score the model's answers. The inputs might be 200 real customer questions, the expected outputs the correct answers, and the score the share the model gets right. Scoring can be exact matching, a check that code passes its tests, a rubric applied by people, or another AI model acting as a judge with careful instructions.",
          "Public evals, often called benchmarks, compare models on shared tasks such as maths problems, coding challenges or general knowledge. Private evals use your own data and matter more for your own product, because they test exactly what your users need.",
        ],
      },
      {
        h: "Why evals matter",
        p: [
          "AI models do not behave like ordinary code: a small change to a prompt or a switch to a newer model can fix one case and quietly break three others. Without an eval you are guessing from a handful of examples. With one, you can try a change, run the eval and see whether the score went up or down across hundreds of cases in minutes. Teams that ship reliable AI products usually say their eval set is their most valuable asset.",
          "Safety teams also use evals to test for harmful behaviour, such as giving dangerous instructions or being easily tricked by prompt injection, before a model is released.",
        ],
      },
      {
        h: "Building a good eval",
        p: [
          "Start small with 20 to 50 real examples, including the hard and weird ones, not just the easy cases. Write down what a good answer must contain. Add every bug you find in real use as a new test case. Watch for contamination: if a public benchmark's questions were in a model's training data, its score overstates its skill. And look at the failures by hand, not only the score, because the patterns in what goes wrong tell you what to fix.",
        ],
      },
    ],
  },

  "Learning rate": {
    updated: U,
    sections: [
      {
        h: "What the learning rate controls",
        p: [
          "During training, gradient descent works out which direction to move each weight to reduce the loss. The learning rate decides how far to move. Picture walking down a foggy hill: the gradient tells you which way is downhill, and the learning rate is your stride. Tiny strides are safe but take forever. Huge strides can overshoot the valley and land higher up the other side, again and again.",
          "Typical values are small, such as 0.001 for training from scratch with the popular Adam optimiser, and often much smaller, like 0.00002, when fine-tuning a large pre-trained model so it does not forget what it already knows.",
        ],
      },
      {
        h: "Signs it is wrong",
        p: [
          "If the loss jumps around wildly, becomes \"NaN\" (not a number) or gets worse over time, the learning rate is probably too high. If the loss falls painfully slowly or stalls early at a poor value, it may be too low. Plotting the training loss after every few steps is the quickest way to tell. A common trick is a learning-rate range test: train briefly while steadily raising the rate, and pick a value a little below where the loss starts to blow up.",
        ],
      },
      {
        h: "Schedules and warm-up",
        p: [
          "Most modern training does not keep the learning rate fixed. A short warm-up starts very low and ramps up over the first few hundred steps, which avoids unstable early updates. A decay schedule then lowers it over time, often along a smooth cosine curve, so the model takes big steps early to make fast progress and small steps later to settle into a good spot. Large language models are trained this way.",
          "The learning rate is usually the single most important setting to tune. If you only have time to try one thing when a model will not train well, try a few learning rates spread out by factors of about three, such as 0.0003, 0.001 and 0.003.",
        ],
      },
      {
        h: "Try it yourself",
        p: [
          "In the free TensorFlow Playground website, train a small network on one of the sample datasets with the default learning rate, then set it ten times higher and ten times lower and train again. Watch the loss curve in the corner. Too high makes it jump around or never settle; too low makes it crawl. Seeing it takes about two minutes and makes the idea stick.",
        ],
      },
    ],
  },
  "Bias (in data)": {
    updated: "2026-12-29",
    sections: [
      {
        h: "How bias gets into a model",
        p: [
          "A model learns only from the examples it is shown. If those examples are lopsided, the model copies the lopsidedness, and nobody has to tell it to. A face-recognition system trained mostly on lighter-skinned faces will make more mistakes on darker-skinned faces. A loan model trained on decades of past decisions will learn whatever unfairness was in those decisions, because to the model the past simply is the right answer.",
          "Bias can slip in at several points: who collected the data, which examples were left out, how people labelled them, and what the model was asked to predict. Even a sensible-sounding target can hide a problem. Predicting \"who was arrested\" is not the same as predicting \"who committed a crime\", because arrests also reflect where police chose to look.",
        ],
      },
      {
        h: "Why removing the obvious column is not enough",
        p: [
          "A common first fix is to delete sensitive fields such as gender or ethnicity from the data. It rarely works on its own. Other fields act as stand-ins, or proxies: a postcode can reveal ethnicity, a first name can reveal gender, and the gaps in a CV can reveal who took time off to raise children. The model finds these patterns because they help it match the past.",
          "Large language models show the same effect with words. Because they learn from text written by people, they can pick up stereotypes, such as assuming a nurse is a woman or an engineer is a man, unless their makers test for it and correct it.",
        ],
      },
      {
        h: "How teams find and reduce it",
        p: [
          "The most useful habit is to measure results separately for each group instead of looking only at overall accuracy. A model that is 95% accurate overall can still be 99% accurate for one group and 80% for another. Once a gap is visible, teams can collect more examples from the groups that are missing, rebalance the training data, change what the model is asked to predict, or keep a person in the loop for high-stakes decisions.",
          "There is no single number that proves a model is fair, and different fairness goals can pull against each other. That is why careful teams write down which goal they chose and why, and keep checking after launch, since the people using a system can change over time.",
        ],
      },
      {
        h: "Bias in the statistics sense",
        p: [
          "You will also see \"bias\" used in two narrower ways. In a neural network, a bias is a small extra number added in each neuron so it can shift its output, with nothing to do with fairness. And in the \"bias-variance trade-off\", bias means a model is too simple to capture the real pattern. This page is about the first and most talked-about meaning: unfairness learned from data.",
        ],
      },
    ],
  },

  Augmentation: {
    updated: "2026-12-29",
    sections: [
      {
        h: "Augmentation versus automation",
        p: [
          "Augmentation means AI makes a person better or faster at a task while the person stays in charge. Automation means the machine does the task instead of the person. The same tool can be used either way. A writing assistant that suggests a clearer sentence, which you accept or ignore, is augmentation. A system that writes and sends customer emails with nobody reading them first is automation.",
          "The difference matters because it decides who is responsible for the result and who catches the mistakes. With augmentation, a person checks the AI's work and adds judgement, context and care. With automation, mistakes reach the real world directly unless someone designs checks around the system.",
        ],
      },
      {
        h: "Everyday examples",
        p: [
          "A radiologist uses an AI tool that highlights areas on a scan worth a second look, then makes the diagnosis. A programmer uses a coding assistant to draft a function, then reads, tests and fixes it. A teacher asks a chatbot for five practice questions at different levels, then picks and edits the best two. A small-business owner uses AI to turn rough notes into a tidy quote, then checks the prices.",
          "In each case the AI removes some of the slow or tedious part, and the person keeps the part that needs judgement. Our Everyday AI guides are written in this spirit: every guide ends with what you should still check yourself.",
        ],
      },
      {
        h: "Why it is often the better choice",
        p: [
          "Today's AI is fast and broad but still makes confident mistakes, which people call hallucinations. Keeping a person in the loop catches those mistakes before they cause harm. It also tends to win on results: studies of people working with AI assistants, such as customer support agents and consultants, have found the biggest gains for less experienced workers, as long as the task suits the tool. On tasks outside what the AI does well, blindly trusting it made people's work worse.",
          "A simple rule: augment where errors are costly or hard to spot, and consider automating only where mistakes are cheap, easy to catch and easy to undo.",
        ],
      },
      {
        h: "Not to be confused with data augmentation",
        p: [
          "In machine learning there is a separate idea with a similar name. Data augmentation means making extra training examples from the ones you have, for example by flipping, cropping or slightly rotating photos, so a model sees more variety and generalises better. It is a training trick, not a way of working with AI.",
        ],
      },
    ],
  },

  "Open-weight model": {
    updated: "2026-12-29",
    sections: [
      {
        h: "What \"weights\" are, and why publishing them matters",
        p: [
          "A model's weights are the billions of numbers it learned during training. Together they are the model: the code that runs them is fairly small and standard. When a company publishes the weights, anyone can download the model and run it on their own computer or server, without sending their data to the company and without paying per message.",
          "Well-known families with published weights include Meta's Llama, Mistral's models, Google's Gemma, Alibaba's Qwen and DeepSeek's models. Closed models, such as the ones behind ChatGPT, Claude and Gemini, can only be used through the company's app or API.",
        ],
      },
      {
        h: "Open-weight is not quite open source",
        p: [
          "In traditional software, open source means you get the full source code and the right to use, change and share it. For AI, the closest equivalent would be the training data, the training code and the weights, all under a permissive licence. Most popular models only release the weights, often with a licence that adds conditions, such as limits for very large companies or rules on how the model may be used. That is why many people say \"open-weight\" rather than \"open source\". A few projects, such as AI2's OLMo, also release their data and code.",
        ],
      },
      {
        h: "Why people choose them",
        p: [
          "Privacy: your data never leaves your machine. Cost: after the hardware, there is no per-use fee. Control: you can fine-tune the model on your own examples, for instance with LoRA, and it will not change or disappear when a company updates its service. Learning: you can look inside, measure and experiment in ways a closed API does not allow.",
          "The trade-offs are real. The largest open-weight models need powerful GPUs, although smaller and quantised versions run on a good laptop. You are responsible for safety filters and updates. And the very best closed models are often still ahead on the hardest tasks, even if the gap has narrowed.",
        ],
      },
      {
        h: "How to try one",
        p: [
          "Free tools such as Ollama and LM Studio let you download a small open-weight model and chat with it on your own computer in a few minutes. Hugging Face hosts thousands of them, each with a model card describing its size, licence and intended use. Our guide to running an LLM locally walks through the steps.",
        ],
      },
    ],
  },

  Temperature: {
    updated: "2026-12-29",
    sections: [
      {
        h: "What temperature changes",
        p: [
          "A language model writes by choosing one token at a time. At each step it scores every possible next token, and those scores are turned into probabilities. Temperature reshapes those probabilities before one token is picked. A low temperature sharpens them, so the most likely token wins almost every time. A high temperature flattens them, so less likely tokens get picked more often.",
          "Temperature does not make the model smarter or add knowledge. It only changes how adventurous the choice of words is. At or near 0 the same prompt gives nearly the same answer every time. Around 0.7 to 1 answers vary in wording. Well above 1, replies get surprising and, at the extreme, stop making sense.",
        ],
      },
      {
        h: "Which setting to use",
        p: [
          "Use a low temperature, around 0 to 0.3, when there is one right answer: pulling facts out of a document, writing code, classifying messages or answering maths questions. Use a medium setting, around 0.7, for everyday chat and explanations. Use a higher setting, around 0.9 to 1.2, when you want variety: brainstorming names, poems, story ideas or many different rewrites of a sentence.",
          "A low temperature does not stop hallucinations. If the model has learned something wrong, it will repeat it confidently and consistently. For accuracy, giving the model good source material, as with RAG, matters far more than temperature.",
        ],
      },
      {
        h: "Temperature, top-p and other settings",
        p: [
          "You will often see temperature next to top-p, also called nucleus sampling. Top-p keeps only the smallest group of tokens whose probabilities add up to a set share, such as 90%, and picks from those. Top-k keeps a fixed number of the most likely tokens. They all trade predictability against variety, and most guides suggest changing either temperature or top-p, not both at once.",
          "Chat apps such as ChatGPT choose these settings for you. Developers set them through the API, and local tools like Ollama and LM Studio expose them in their settings.",
        ],
      },
      {
        h: "Try it yourself",
        p: [
          "Run a small open-weight model locally, or use a model playground, and ask for \"a name for a cosy café\" five times at temperature 0, then five times at 1.2. At 0 you will see the same name or nearly the same each time; at 1.2 you get a list of very different ideas, a few of them odd. It takes two minutes and shows exactly what the setting does.",
        ],
      },
    ],
  },
};

/** Terms with a full explanation get an indexed page; the rest are noindex. */
export const isIndexedTerm = (term: string) => term in termDeep;
