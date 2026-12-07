import type { GraphicId } from "./types";

/**
 * "X vs Y" pages: two ideas people mix up, side by side. Answer first, then a
 * table, when to use each, an example and FAQs. `terms` are exact glossary
 * term names (each page links them and their term pages link back here).
 * Lessons are "level/slug" keys.
 */
export type Comparison = {
  slug: string;
  a: string;
  b: string;
  /** The page heading, phrased the way people ask. */
  title: string;
  seoTitle: string;
  description: string;
  published: string;
  updated?: string;
  /** Two to four sentences that answer the question on their own. */
  answer: string;
  rows: { aspect: string; a: string; b: string }[];
  whenA: string[];
  whenB: string[];
  example: string;
  faqs: { q: string; a: string }[];
  terms: string[];
  lessons: string[];
  graphic?: { id: GraphicId; caption: string };
};

export const comparisons: Comparison[] = [
  {
    slug: "supervised-vs-unsupervised-learning",
    a: "Supervised learning",
    b: "Unsupervised learning",
    title: "Supervised vs unsupervised learning: what's the difference?",
    seoTitle: "Supervised vs Unsupervised Learning: Differences and Examples",
    description:
      "Supervised learning trains on labelled examples to predict an answer; unsupervised learning finds patterns in unlabelled data. The differences, examples, and when to use each, in plain English.",
    published: "2026-12-07",
    answer:
      "Supervised learning learns from labelled examples, data where the right answer is already attached, so it can predict that answer for new data: spam or not spam, the price of a house. Unsupervised learning gets data with no labels and finds structure on its own, such as groups of similar customers. Use supervised learning when you know what you want to predict and have labels; use unsupervised learning to explore data or when labels don't exist.",
    rows: [
      { aspect: "Training data", a: "Labelled: each example has the right answer", b: "Unlabelled: just the raw data" },
      { aspect: "Goal", a: "Predict a known target", b: "Discover hidden structure" },
      { aspect: "Typical tasks", a: "Classification, regression", b: "Clustering, dimensionality reduction, anomaly detection" },
      { aspect: "How you check it", a: "Compare predictions with true labels", b: "Harder: judge whether the groups make sense" },
      { aspect: "Cost", a: "Labels can be slow and expensive to collect", b: "Data is cheap; interpreting results takes work" },
      { aspect: "Example algorithms", a: "Linear regression, decision trees, neural networks", b: "k-means, PCA, autoencoders" },
    ],
    whenA: ["You know the answer you want to predict", "You have (or can get) labelled examples", "You need a measurable accuracy"],
    whenB: ["You have no labels", "You want to explore or segment data", "You're looking for unusual items or a compact summary"],
    example:
      "A shop with past orders marked \"returned\" or \"kept\" can train a supervised model to predict returns. The same shop, with no labels at all, can use unsupervised clustering to discover groups like bargain hunters and weekend gift buyers.",
    faqs: [
      {
        q: "Is ChatGPT supervised or unsupervised?",
        a: "Both, plus more. Pretraining on raw text is self-supervised (the next word acts as a free label). Instruction tuning is supervised, and preference tuning uses reinforcement learning.",
      },
      {
        q: "What is semi-supervised learning?",
        a: "A mix: a small labelled set plus lots of unlabelled data. The model learns from the labels and uses the unlabelled data to understand the overall shape of the data.",
      },
      {
        q: "Is reinforcement learning supervised?",
        a: "No. Reinforcement learning is a third type: an agent learns by trial and error from rewards, not from labelled answers.",
      },
    ],
    terms: ["Supervised learning", "Unsupervised learning", "Clustering", "Classification", "Regression", "Training data"],
    lessons: ["beginner/three-ways-to-learn", "intermediate/clustering", "intermediate/regression"],
    graphic: { id: "three-learnings", caption: "The three main ways machines learn: from labelled examples, from unlabelled data, and from rewards." },
  },
  {
    slug: "classification-vs-regression",
    a: "Classification",
    b: "Regression",
    title: "Classification vs regression: what's the difference?",
    seoTitle: "Classification vs Regression in Machine Learning (with Examples)",
    description:
      "Classification predicts a category (spam or not spam); regression predicts a number (a price, a temperature). Differences, examples, metrics, and how to tell which one your problem needs.",
    published: "2026-12-07",
    answer:
      "Classification and regression are both supervised learning. Classification predicts a category, such as spam or not spam, cat or dog. Regression predicts a number on a continuous scale, such as a house price or tomorrow's temperature. Ask what the answer looks like: if it's a label from a fixed list, it's classification; if it's a quantity, it's regression.",
    rows: [
      { aspect: "Output", a: "A category or class", b: "A continuous number" },
      { aspect: "Example question", a: "Is this email spam?", b: "What will this house sell for?" },
      { aspect: "Typical metrics", a: "Accuracy, precision, recall, F1", b: "Mean absolute error, RMSE, R²" },
      { aspect: "Common models", a: "Logistic regression, decision trees, neural networks", b: "Linear regression, decision trees, neural networks" },
      { aspect: "Typical output layer", a: "Probabilities over classes", b: "A single number" },
    ],
    whenA: ["The answer is one of a fixed set of labels", "You care about yes/no decisions", "You need probabilities for each class"],
    whenB: ["The answer is an amount, size, time or price", "Being close matters more than exactly right", "You want to forecast a trend"],
    example:
      "A bank predicting whether a loan will default (yes or no) is classification. The same bank predicting how much a customer will spend next month is regression.",
    faqs: [
      {
        q: "Is logistic regression classification or regression?",
        a: "Classification, despite the name. It predicts the probability of a class, then turns that into a yes or no.",
      },
      {
        q: "Can one model do both?",
        a: "Many model types can, such as decision trees and neural networks, but each trained model is set up for one: a class output or a numeric output.",
      },
    ],
    terms: ["Classification", "Regression", "Precision", "Recall", "Supervised learning", "Decision tree"],
    lessons: ["intermediate/regression", "intermediate/evaluating-models", "intermediate/decision-trees"],
    graphic: { id: "regression", caption: "Regression fits a line or curve through the data to predict a number." },
  },
  {
    slug: "overfitting-vs-underfitting",
    a: "Overfitting",
    b: "Underfitting",
    title: "Overfitting vs underfitting: what's the difference?",
    seoTitle: "Overfitting vs Underfitting in Machine Learning, Explained Simply",
    description:
      "Overfitting means a model memorised its training data and fails on new data; underfitting means it's too simple to learn the pattern at all. How to spot each and how to fix them.",
    published: "2026-12-07",
    answer:
      "Overfitting is when a model learns its training data too well, including the noise, so it scores brilliantly in training but poorly on new data. Underfitting is when a model is too simple or undertrained to capture the real pattern, so it does badly on both. You spot them by comparing training and validation scores, and the goal is the sweet spot in between.",
    rows: [
      { aspect: "What happened", a: "Memorised the training data", b: "Didn't learn the pattern" },
      { aspect: "Training score", a: "Very high", b: "Low" },
      { aspect: "Validation score", a: "Much lower than training", b: "Low, similar to training" },
      { aspect: "Model complexity", a: "Too complex for the data", b: "Too simple for the data" },
      { aspect: "Fixes", a: "More data, regularisation, early stopping, simpler model, augmentation", b: "Bigger model, better features, train longer, less regularisation" },
    ],
    whenA: ["Watch for it with small datasets", "Watch for it with very large, flexible models", "Watch for it when you train for many epochs"],
    whenB: ["Watch for it with very simple models", "Watch for it when training stops too early", "Watch for it when features miss key information"],
    example:
      "A student who memorises past exam answers word for word (overfitting) fails when the questions change. A student who skimmed only the chapter titles (underfitting) fails either way. The one who understood the ideas does well on new questions.",
    faqs: [
      {
        q: "Which is worse, overfitting or underfitting?",
        a: "Both give poor results on new data. Overfitting is sneakier because training scores look great, which is why you always check a separate validation set.",
      },
      {
        q: "What is the bias-variance trade-off?",
        a: "Underfitting is high bias (wrong assumptions), overfitting is high variance (too sensitive to the training data). Good models balance the two.",
      },
    ],
    terms: ["Overfitting", "Regularisation", "Validation set", "Epoch", "Augmentation", "Training data"],
    lessons: ["intermediate/overfitting", "intermediate/evaluating-models", "beginner/data-is-everything"],
    graphic: { id: "fit-spectrum", caption: "Too simple, just right, too complex: underfitting, a good fit and overfitting on the same data." },
  },
  {
    slug: "precision-vs-recall",
    a: "Precision",
    b: "Recall",
    title: "Precision vs recall: what's the difference?",
    seoTitle: "Precision vs Recall Explained Simply (with Examples and F1 Score)",
    description:
      "Precision asks how many of the model's positive calls were right; recall asks how many of the real positives it found. Simple examples, the trade-off between them, and the F1 score.",
    published: "2026-12-07",
    answer:
      "Precision is the share of the model's positive predictions that were actually right: of everything it flagged, how much was correct. Recall is the share of real positives the model found: of everything it should have flagged, how much did it catch. Raising one usually lowers the other. Favour precision when false alarms are costly, recall when misses are costly; the F1 score balances both.",
    rows: [
      { aspect: "Question it answers", a: "When it says yes, how often is it right?", b: "Of all the real yeses, how many did it find?" },
      { aspect: "Formula", a: "True positives ÷ (true positives + false positives)", b: "True positives ÷ (true positives + false negatives)" },
      { aspect: "Hurt by", a: "False positives (false alarms)", b: "False negatives (misses)" },
      { aspect: "Raise it by", a: "Flagging only when very sure", b: "Flagging more liberally" },
      { aspect: "Matters most for", a: "Spam filters, recommendations", b: "Disease screening, fraud detection" },
    ],
    whenA: ["A false alarm is expensive or annoying", "You act on every positive", "Example: sending a real email to spam is bad"],
    whenB: ["A miss is dangerous", "Positives get a second check anyway", "Example: missing a cancer on a scan is bad"],
    example:
      "A fraud model flags 100 transactions and 80 are really fraud: precision is 80%. There were 200 fraudulent transactions in total and it caught 80: recall is 40%. It's careful but misses a lot.",
    faqs: [
      {
        q: "What is the F1 score?",
        a: "The harmonic mean of precision and recall: 2 × P × R ÷ (P + R). It's high only when both are high, so it's a handy single number for imbalanced data.",
      },
      {
        q: "Why not just use accuracy?",
        a: "With rare positives, accuracy misleads. A model that says \"not fraud\" every time can be 99% accurate and catch no fraud at all. Precision and recall reveal that.",
      },
    ],
    terms: ["Precision", "Recall", "Classification", "Eval", "Benchmark"],
    lessons: ["intermediate/evaluating-models", "intermediate/testing-language-models"],
    graphic: { id: "confusion-matrix", caption: "The confusion matrix: true and false positives and negatives, the counts behind precision and recall." },
  },
  {
    slug: "training-vs-inference",
    a: "Training",
    b: "Inference",
    title: "Training vs inference in AI: what's the difference?",
    seoTitle: "AI Training vs Inference: What's the Difference? (Simple Explanation)",
    description:
      "Training is when an AI model learns from data by adjusting its weights; inference is when the finished model is used to answer. How they differ in cost, hardware and speed, explained simply.",
    published: "2026-12-07",
    answer:
      "Training is the learning phase: the model sees huge amounts of data and its parameters are adjusted, over and over, to reduce its errors. Inference is the using phase: the trained model, with its parameters frozen, takes a new input and produces an answer. Training happens once (or occasionally) and is very expensive; inference happens every time someone uses the model and has to be fast and cheap.",
    rows: [
      { aspect: "What happens", a: "Weights are updated to reduce error", b: "Weights are fixed; the model produces outputs" },
      { aspect: "How often", a: "Once, or for each new version", b: "Every request, millions of times a day" },
      { aspect: "Compute", a: "Enormous: weeks on thousands of GPUs for big models", b: "Small per request, large in total" },
      { aspect: "Key algorithm", a: "Backpropagation and gradient descent", b: "A forward pass (plus sampling for LLMs)" },
      { aspect: "Main goal", a: "Accuracy", b: "Speed, cost and reliability" },
      { aspect: "Tricks", a: "Mixed precision, distributed training", b: "Quantisation, KV cache, batching, speculative decoding" },
    ],
    whenA: ["Building a new model", "Fine-tuning a model on your own data", "Updating a model with fresh data"],
    whenB: ["Chatting with an assistant", "Running a model in an app", "Any time a model answers a request"],
    example:
      "Teaching a chef is training: years of practice, many mistakes, adjustments. Cooking dinner for a guest is inference: the skills are fixed and used quickly, every night.",
    faqs: [
      {
        q: "Does ChatGPT learn from my chats during inference?",
        a: "Not in the moment. The model's weights don't change while it answers. Some companies may use conversations to train future versions, depending on your settings and their policy.",
      },
      {
        q: "Which costs more, training or inference?",
        a: "Training costs more per model, but for popular products total inference spending can grow larger than training because the model answers so many requests.",
      },
    ],
    terms: ["Inference", "Gradient descent", "Backpropagation", "Parameters / weights", "Quantisation", "KV cache"],
    lessons: ["advanced/inference-and-serving", "advanced/training-llms", "intermediate/gradient-descent"],
    graphic: { id: "learning-loop", caption: "Training is a loop: predict, measure the error, adjust the weights, repeat. Inference runs just the predict step." },
  },
  {
    slug: "cnn-vs-transformer",
    a: "CNN",
    b: "Transformer",
    title: "CNN vs transformer: what's the difference?",
    seoTitle: "CNN vs Transformer: Differences Explained (Vision Transformers Too)",
    description:
      "CNNs scan data with small filters that spot local patterns; transformers use attention so every part can look at every other part. How they differ, where each wins, and what vision transformers changed.",
    published: "2026-12-07",
    answer:
      "A CNN (convolutional neural network) slides small filters over an image to detect local patterns like edges and textures, building up to bigger shapes layer by layer. A transformer uses attention, letting every piece of the input look at every other piece at once, so it captures long-range relationships. CNNs are efficient and great with small image datasets; transformers scale better with lots of data and power today's language models and many top vision models.",
    rows: [
      { aspect: "Core operation", a: "Convolution: small filters over local patches", b: "Attention: every token weighs every other token" },
      { aspect: "Sees", a: "Local neighbourhoods first, global later", b: "Global relationships from the first layer" },
      { aspect: "Built-in assumptions", a: "Strong (nearby pixels matter; patterns can be anywhere)", b: "Weak; learns structure from data" },
      { aspect: "Data needs", a: "Works well with less data", b: "Shines with lots of data" },
      { aspect: "Cost as input grows", a: "Grows linearly", b: "Attention grows with the square of the length" },
      { aspect: "Best known for", a: "Image recognition, ResNet, on-device vision", b: "LLMs like GPT, vision transformers, multimodal models" },
    ],
    whenA: ["Smaller image datasets", "Phones and edge devices with tight budgets", "Tasks dominated by local texture and shape"],
    whenB: ["Language and any sequence data", "Very large datasets and models", "Mixing text, images and audio in one model"],
    example:
      "To spot a cat, a CNN first finds edges, then whiskers and ears, then the whole cat. A vision transformer cuts the image into patches and lets each patch ask the others \"are you part of the same cat?\" all at once.",
    faqs: [
      {
        q: "Are transformers better than CNNs?",
        a: "Not always. With huge data, transformers often win. With limited data or compute, CNNs and hybrid models remain very competitive.",
      },
      {
        q: "What is a vision transformer (ViT)?",
        a: "A transformer for images, introduced in 2020: it splits an image into small patches, treats each as a token and applies attention, just like words in a sentence.",
      },
    ],
    terms: ["CNN", "Transformer", "Attention", "Neural network", "Computer vision"],
    lessons: ["intermediate/cnns-and-rnns", "advanced/transformers", "intermediate/multimodal-models"],
    graphic: { id: "convolution", caption: "A convolution: a small filter slides over the image, producing a map of where its pattern appears." },
  },
  {
    slug: "parameters-vs-hyperparameters",
    a: "Parameters",
    b: "Hyperparameters",
    title: "Parameters vs hyperparameters: what's the difference?",
    seoTitle: "Parameters vs Hyperparameters in Machine Learning, Simply Explained",
    description:
      "Parameters (weights) are learned by the model from data; hyperparameters, like learning rate and batch size, are set by people before training. Examples, and how hyperparameters are tuned.",
    published: "2026-12-07",
    answer:
      "Parameters are the numbers a model learns from data during training, mainly the weights and biases of a neural network; \"a 7-billion-parameter model\" counts these. Hyperparameters are the settings people choose before training that control how learning happens, such as the learning rate, batch size, number of epochs and model size. The model learns parameters; you tune hyperparameters.",
    rows: [
      { aspect: "Who sets them", a: "The training algorithm, from data", b: "People (or a tuning search), before training" },
      { aspect: "Examples", a: "Weights and biases", b: "Learning rate, batch size, epochs, number of layers" },
      { aspect: "How many", a: "Thousands to trillions", b: "Usually a handful to a few dozen" },
      { aspect: "Saved in the model file", a: "Yes, they are the model", b: "Recorded in the config, not learned" },
      { aspect: "How they're chosen", a: "Gradient descent", b: "Experience, grid or random search, Bayesian tuning" },
    ],
    whenA: ["Counting model size (\"70B\")", "Fine-tuning changes them", "Quantisation compresses them"],
    whenB: ["Training is unstable or slow (try the learning rate)", "The model overfits (more regularisation, fewer epochs)", "Planning a training run"],
    example:
      "In baking, the recipe's oven temperature and baking time are hyperparameters you choose; how the dough actually rises and browns is like the parameters, the result of the process.",
    faqs: [
      {
        q: "Is temperature a hyperparameter?",
        a: "Temperature is a sampling setting used at inference, not during training. People sometimes call it a hyperparameter because you set it rather than the model learning it.",
      },
      {
        q: "What is the most important hyperparameter?",
        a: "The learning rate is usually the first to tune. Too high and training diverges; too low and it crawls.",
      },
    ],
    terms: ["Parameters / weights", "Learning rate", "Batch / mini-batch", "Epoch", "Gradient descent", "Temperature"],
    lessons: ["intermediate/gradient-descent", "beginner/how-machines-learn", "advanced/training-llms"],
    graphic: { id: "gradient-descent", caption: "Gradient descent adjusts the parameters step by step; the learning rate (a hyperparameter) sets the step size." },
  },
  {
    slug: "chatbot-vs-ai-agent",
    a: "Chatbot",
    b: "AI agent",
    title: "Chatbot vs AI agent: what's the difference?",
    seoTitle: "Chatbot vs AI Agent: What's the Difference? (Examples and When to Use)",
    description:
      "A chatbot answers your messages; an AI agent works towards a goal by planning, using tools and taking actions over many steps. Differences, examples, risks and when to use each.",
    published: "2026-12-07",
    answer:
      "A chatbot responds to what you type, one turn at a time, and mostly produces text. An AI agent is given a goal and works towards it on its own: it plans steps, uses tools such as web search, code or apps, checks results and keeps going until the task is done. Many assistants now do both, switching to agent mode for multi-step tasks. Agents can do more, which also means more can go wrong, so they need tighter permissions and human checks.",
    rows: [
      { aspect: "Input", a: "A message", b: "A goal or task" },
      { aspect: "Steps", a: "One reply per turn", b: "Many steps in a loop until done" },
      { aspect: "Tools", a: "Few or none", b: "Search, code, files, apps (often via MCP)" },
      { aspect: "Takes actions", a: "Rarely", b: "Yes: edits, sends, books, runs" },
      { aspect: "Main risk", a: "Wrong or made-up answers", b: "Wrong actions, prompt injection, runaway costs" },
      { aspect: "Examples", a: "FAQ bot, basic chat assistant", b: "Coding agents, research agents, browser agents" },
    ],
    whenA: ["Quick questions and explanations", "Drafting and rewriting", "Low-risk, single-step help"],
    whenB: ["Multi-step tasks across tools", "Repetitive work you can describe clearly", "Tasks where results can be checked or reviewed"],
    example:
      "Ask a chatbot \"how do I find cheap flights to Rome?\" and it explains. Ask an agent \"find three flights to Rome under $400 next month and put them in a table\" and it searches, compares and builds the table itself.",
    faqs: [
      {
        q: "Is ChatGPT a chatbot or an agent?",
        a: "Both. Plain chat is a chatbot; when it searches, runs code or carries out multi-step tasks on its own, it's acting as an agent.",
      },
      {
        q: "What is agentic AI?",
        a: "AI that acts with some independence towards goals: planning, using tools and taking actions, rather than only answering prompts.",
      },
    ],
    terms: ["Chatbot", "Agent", "LLM", "Prompt injection", "Chain of thought"],
    lessons: ["advanced/agents-in-depth", "advanced/rag-and-agents", "beginner/meet-llms"],
  },
  {
    slug: "ai-vs-machine-learning-vs-deep-learning",
    a: "AI",
    b: "Machine learning",
    title: "AI vs machine learning vs deep learning: what's the difference?",
    seoTitle: "AI vs Machine Learning vs Deep Learning: The Difference, Simply",
    description:
      "AI is the goal of making computers act smart. Machine learning is one way to get there, by learning from examples. Deep learning is a kind of machine learning that uses many-layered neural networks. The differences, examples and how they fit together.",
    published: "2026-12-07",
    answer:
      "Artificial intelligence (AI) is the big goal: computers doing things we'd call smart, like understanding speech or playing chess. Machine learning (ML) is one way to reach that goal, where the computer learns rules from examples instead of being told them. Deep learning is a kind of machine learning that uses neural networks with many layers, and it powers today's chatbots, image generators and voice assistants. So all deep learning is machine learning, and all machine learning is AI, but not all AI is machine learning.",
    rows: [
      { aspect: "What it is", a: "The whole field: making machines act intelligently", b: "A subset of AI: learning patterns from data" },
      { aspect: "How it gets its rules", a: "Hand-written rules, search, logic or learning", b: "Learned from examples; deep learning learns them with many-layered neural networks" },
      { aspect: "Data needed", a: "Can need none (rule-based systems)", b: "Lots of examples; deep learning needs the most" },
      { aspect: "Example without the other", a: "A chess engine built only from search and hand-written rules", b: "Every ML system counts as AI, so there is none" },
      { aspect: "Classic examples", a: "Expert systems, route planners, game AI", b: "Spam filters, recommendations; deep learning: ChatGPT, face unlock" },
      { aspect: "Where deep learning fits", a: "Inside machine learning, which is inside AI", b: "The many-layered neural-network branch of machine learning" },
    ],
    whenA: [
      "You're talking about the whole field or the goal",
      "The system follows rules people wrote, like a thermostat schedule or a tax calculator",
      "You don't know or care how it works inside",
    ],
    whenB: [
      "The system improves by learning from data",
      "You'd say \"trained on\" (say deep learning if it uses a large neural network)",
      "Rules are too fuzzy to write by hand, like spotting a cat in a photo",
    ],
    example:
      "A spam filter shows all three. An old filter that blocks any email containing \"free money\" follows a rule a person wrote: that's AI without machine learning. A filter that studied thousands of emails marked spam or not spam learned its own rules: that's machine learning. A filter that uses a large neural network to read the whole message, wording and all, is deep learning.",
    faqs: [
      {
        q: "Is ChatGPT AI or machine learning?",
        a: "Both, and more specifically deep learning. ChatGPT is a large language model, a deep neural network trained on huge amounts of text, which makes it machine learning, which makes it AI.",
      },
      {
        q: "Can AI exist without machine learning?",
        a: "Yes. Early AI, such as chess programs and expert systems, used rules and search written by people. Most AI today uses machine learning because learning from data works better for messy problems like language and images.",
      },
      {
        q: "Is deep learning better than machine learning?",
        a: "Not always. Deep learning shines with huge datasets and messy inputs such as images, audio and text. For small, tidy tables of data, simpler machine learning like decision trees is often as accurate, faster and easier to explain.",
      },
      {
        q: "Where does generative AI fit?",
        a: "Generative AI, which makes new text, images or sound, is built with deep learning. It sits inside deep learning, inside machine learning, inside AI.",
      },
    ],
    terms: ["Artificial intelligence", "Machine learning", "Deep learning", "Neural network", "Generative AI", "Expert system"],
    lessons: ["beginner/what-is-ai", "beginner/how-machines-learn", "beginner/neural-networks-gently"],
    graphic: { id: "ai-nesting", caption: "AI contains machine learning, which contains deep learning. Generative AI is built with deep learning." },
  },
  {
    slug: "agentic-ai-vs-generative-ai",
    a: "Generative AI",
    b: "Agentic AI",
    title: "Agentic AI vs generative AI: what's the difference?",
    seoTitle: "Agentic AI vs Generative AI: The Difference in Simple Terms",
    description:
      "Generative AI makes things when you ask: text, images, code. Agentic AI is given a goal and works towards it, planning steps, using tools and checking results. The difference in simple terms, with examples.",
    published: "2026-12-07",
    answer:
      "Generative AI creates something when you ask: an email, a picture, a piece of code. You prompt, it answers, and you decide what to do next. Agentic AI is given a goal and works towards it on its own: it plans steps, uses tools such as search, code or apps, looks at the results and keeps going until the job is done. Most AI agents use a generative model as their brain, so agentic AI is generative AI plus planning, tools and the freedom to act, which also means it needs tighter limits and human checks.",
    rows: [
      { aspect: "You give it", a: "A prompt", b: "A goal" },
      { aspect: "It gives back", a: "Content: text, images, audio, code", b: "A finished task, plus a report of what it did" },
      { aspect: "Steps", a: "One answer per prompt", b: "A loop: plan, act, check, repeat" },
      { aspect: "Tools", a: "Usually none", b: "Search, code, files, apps (often via MCP)" },
      { aspect: "Who decides the next step", a: "You", b: "The agent, within the limits you set" },
      { aspect: "Main risk", a: "Wrong or made-up content", b: "Wrong actions, prompt injection, runaway costs" },
    ],
    whenA: ["You want a draft, an idea or an explanation", "You'll review and use the output yourself", "The task fits in one step"],
    whenB: ["The task takes many steps across tools", "Results can be checked automatically or reviewed at the end", "It's routine work you can describe clearly"],
    example:
      "Ask generative AI \"write an email inviting the team to a meeting\" and you get a draft to send yourself. Ask an agent \"set up a meeting with the team next week\" and it checks everyone's calendar, picks a time, sends the invites and tells you when it's booked.",
    faqs: [
      {
        q: "Is ChatGPT agentic AI?",
        a: "Sometimes. Plain chat is generative AI. When it searches the web, runs code or carries out a multi-step task on its own in agent mode, it's acting as agentic AI.",
      },
      {
        q: "What is an example of agentic AI?",
        a: "A coding agent that reads a codebase, fixes a bug across several files and runs the tests; a research agent that searches dozens of pages and writes a sourced report; a browser agent that fills in forms for you.",
      },
      {
        q: "Is agentic AI the same as an AI agent?",
        a: "Nearly. An AI agent is one system that acts towards a goal. Agentic AI is the broader idea, and can mean several agents working together.",
      },
      {
        q: "Is agentic AI safe?",
        a: "It can be, with limits: give it only the permissions it needs, ask it to confirm before spending money or sending messages, and review what it did. More freedom to act means more ways for a mistake to matter.",
      },
    ],
    terms: ["Generative AI", "Agent", "LLM", "Prompt injection", "Chain of thought"],
    lessons: ["advanced/agents-in-depth", "advanced/rag-and-agents", "beginner/meet-llms"],
    graphic: { id: "agent-loop", caption: "Generative AI answers once. Agentic AI loops: plan, act with a tool, check the result, and repeat until the goal is met." },
  },
];

/** "Precision vs recall", "CNN vs transformer", "Chatbot vs AI agent": the second name lowercased unless it starts with an acronym. */
export const vsLabel = (c: Comparison) =>
  `${c.a} vs ${/^[A-Z][a-z]/.test(c.b) ? c.b[0].toLowerCase() + c.b.slice(1) : c.b}`;

export const getComparison = (slug: string) => comparisons.find((c) => c.slug === slug);

/** Comparisons that involve a glossary term, for links on term pages. */
export const comparisonsForTerm = (term: string) => comparisons.filter((c) => c.terms.includes(term));

/** One comparison as Markdown, for llms-full.txt. */
export const compareMarkdown = (c: Comparison, url: string) =>
  [
    `## ${c.title}`,
    `Source: ${url}`,
    c.answer,
    [`| | ${c.a} | ${c.b} |`, "|---|---|---|", ...c.rows.map((r) => `| ${r.aspect} | ${r.a} | ${r.b} |`)].join("\n"),
    `**Use ${c.a} when:**\n${c.whenA.map((w) => `- ${w}`).join("\n")}`,
    `**Use ${c.b} when:**\n${c.whenB.map((w) => `- ${w}`).join("\n")}`,
    `**Example:** ${c.example}`,
    ...c.faqs.map((f) => `**${f.q}** ${f.a}`),
  ].join("\n\n");
