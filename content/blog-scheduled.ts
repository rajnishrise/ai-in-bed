import type { BlogPost } from "./blog";

/**
 * Round four of the blog (Dec 2026 to Jan 2027), released one or two a week.
 *
 * Every post here is written in advance and stays hidden until its `published`
 * date (see content/publish.ts). The scheduled GitHub Action
 * (.github/workflows/scheduled-publish.yml) rebuilds the site on those days,
 * so each post goes live on its own date without anyone pressing a button.
 */
export const scheduledPosts: BlogPost[] = [
  {
    slug: "how-do-ai-image-generators-work",
    title: "How do AI image generators work? Diffusion, simply explained",
    seoTitle: "How Do AI Image Generators Work? Diffusion Models Explained Simply",
    description:
      "AI image generators like Midjourney, DALL-E and Stable Diffusion start from random noise and remove it step by step, guided by your prompt. How diffusion models are trained, how text steers them, and why they still get hands and text wrong.",
    topic: "How AI works",
    published: "2026-12-30",
    answer:
      "Most AI image generators are diffusion models. During training they see millions of pictures with noise added in small steps and learn to predict, and remove, that noise. To make a new image they start from pure random noise and remove a little at a time, usually 20 to 50 steps, while a text encoder steers each step towards what your prompt describes. The picture is never copied from anywhere: it is built up from noise.",
    takeaways: [
      "Image generators learn to turn noise into pictures by first learning to remove noise from real pictures.",
      "Your prompt is turned into numbers (an embedding) that nudges every denoising step.",
      "Many tools work in a small compressed \"latent\" space, which is why they run on a single graphics card.",
      "They struggle with hands, text and counting because they learn patterns of pixels, not rules about the world.",
    ],
    sections: [
      {
        heading: "The core idea: learn to clean up noise",
        blocks: [
          "Take a photo of a cat and sprinkle a little random static over it. Then a little more. Repeat a thousand times and you are left with pure grey fuzz. That is the **forward process**, and it needs no AI at all.",
          "A [diffusion model](/glossary/diffusion-model) is a [neural network](/glossary/neural-network) trained to run that film backwards. It is shown a noisy picture and asked: what noise was added here? Each time it guesses wrong, [gradient descent](/learn/intermediate/gradient-descent) nudges it to guess better. After millions of pictures it gets very good at the job.",
          "Here is the clever part. Once a model can remove a little noise from any picture, you can hand it pure noise and ask it to clean up. It removes a little, then a little more, and a picture slowly appears that never existed before. The 2020 paper *Denoising Diffusion Probabilistic Models* by Ho, Jain and Abbeel showed this works for high-quality images, and almost every image generator since builds on it.",
          { tip: "Our beginner lesson [How AI makes pictures](/learn/beginner/how-ai-makes-pictures) shows the noise-to-picture steps one card at a time." },
        ],
      },
      {
        heading: "How your prompt steers the picture",
        blocks: [
          "Noise on its own would give a random picture. To get \"a fox reading in bed, watercolour\", the model needs to know what you asked for at every step.",
          {
            ol: [
              "**Your prompt is encoded.** A text model turns your words into an [embedding](/glossary/embedding), a list of numbers that captures their meaning. Early systems used OpenAI's CLIP, trained on hundreds of millions of image and caption pairs to put matching pictures and words close together.",
              "**Each step is conditioned on it.** The denoising network reads the embedding through [attention](/glossary/attention), so it removes noise in a way that moves the picture towards your description.",
              "**Guidance turns up the volume.** A trick called classifier-free guidance compares a step made with your prompt to one made without it, and pushes further in the direction your prompt adds. A higher guidance setting follows the prompt more literally, at some cost to natural look.",
            ],
          },
          "This is also why the same prompt gives a different image each time: each run starts from a different patch of random noise, called the **seed**. Reuse the seed and settings and you get the same picture again.",
        ],
      },
      {
        heading: "Why it runs on a laptop: latent diffusion",
        blocks: [
          "Cleaning up a full 1024 by 1024 pixel image fifty times is slow. In 2022, Rombach and colleagues published *latent diffusion*, the method behind Stable Diffusion. A separate network first squeezes images into a much smaller grid of numbers, the **latent space**, about 48 times smaller. All the denoising happens there, and a decoder turns the finished latent back into pixels at the end.",
          "That one change cut the cost enough for open models to run on a gaming graphics card, which is a big reason open image models spread so fast. Newer systems swap the original U-Net denoiser for a [transformer](/glossary/transformer), and some use related methods such as flow matching, but the shape of the idea is the same: start from noise, refine step by step, guided by text.",
        ],
      },
      {
        heading: "Why AI images get hands, text and counting wrong",
        blocks: [
          "A diffusion model learns what pixels tend to look like next to other pixels. It does not hold a rule like \"hands have five fingers\" or \"this word is spelled C-A-F-E\". That leads to familiar mistakes:",
          [
            "**Hands and fingers.** Hands appear in endless poses and are often partly hidden in photos, so the patterns are hard to learn. Newer models are much better, but extra or merged fingers still slip through.",
            "**Text in images.** Letters must be exactly right to read, and a near-miss looks like gibberish. Models trained with stronger text encoders have improved a lot here.",
            "**Counting and layout.** \"Three red cups to the left of a blue plate\" asks for exact numbers and positions, which pattern-matching handles poorly.",
            "**Bias.** A model learns from its [training data](/glossary/training-data). If most photos of \"a doctor\" in that data show one kind of person, its pictures will too. See [bias in data](/glossary/bias).",
          ],
          "These same flaws are useful clues when you want to tell whether a picture is real. Our guide on [how to spot AI-generated images, video and text](/blog/how-to-spot-ai-generated-content) covers them.",
        ],
      },
      {
        heading: "Copyright, consent and using image generators well",
        blocks: [
          "Image models are trained on huge collections of pictures gathered from the web, often without the artists' permission. Several lawsuits about this are still working through the courts, and the rules differ by country. If you use generated images in your work, check the tool's licence and be open that a picture is AI-made.",
          "For everyday use, our guide to [AI image generators](/everyday-ai/ai-image-generators) compares open-source, free and paid tools and has prompts to start with. The [diffusion lesson](/learn/advanced/diffusion) goes deeper into the maths if you want it.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do AI image generators copy existing pictures?",
        a: "Not in the normal case. They build each image from random noise using patterns learned in training, so the result is new. Researchers have shown models can occasionally reproduce near-copies of images that appeared many times in their training data, which is part of the copyright debate.",
      },
      {
        q: "What is the difference between Stable Diffusion, DALL-E and Midjourney?",
        a: "All three are diffusion-based image generators. Stable Diffusion releases open weights you can run yourself; DALL-E (OpenAI) and Midjourney are closed services you use through an app or website. They differ in training data, style and how closely they follow prompts.",
      },
      {
        q: "What does the seed mean in an image generator?",
        a: "The seed picks the starting patch of random noise. The same prompt, settings and seed give the same image, which is handy when you want to change one word and compare.",
      },
      {
        q: "Why does it take several seconds to make an image?",
        a: "The model runs its network once per denoising step, usually 20 to 50 times. Faster \"turbo\" or distilled models are trained to do the job in one to four steps.",
      },
    ],
    lessons: ["beginner/how-ai-makes-pictures", "advanced/diffusion", "intermediate/embeddings", "intermediate/multimodal-models"],
    sources: [
      { title: "Denoising Diffusion Probabilistic Models", url: "https://arxiv.org/abs/2006.11239", by: "Ho, Jain and Abbeel, 2020" },
      { title: "High-Resolution Image Synthesis with Latent Diffusion Models", url: "https://arxiv.org/abs/2112.10752", by: "Rombach et al., 2022", note: "The Stable Diffusion paper" },
      { title: "Learning Transferable Visual Models From Natural Language Supervision (CLIP)", url: "https://arxiv.org/abs/2103.00020", by: "Radford et al., 2021" },
      { title: "Hugging Face Diffusion Models Course", url: "https://huggingface.co/learn/diffusion-course", by: "Hugging Face", note: "Free course" },
    ],
  },

  {
    slug: "will-ai-take-my-job",
    title: "Will AI take my job? An honest, evidence-based guide",
    seoTitle: "Will AI Take My Job? What the Research Says and What to Do Now",
    description:
      "Will AI replace your job? What studies from the World Economic Forum, the ILO and Stanford actually show, which tasks are most exposed, why early-career workers feel it first, and practical steps to stay valuable.",
    topic: "AI and society",
    published: "2027-01-02",
    answer:
      "For most people, AI is more likely to change their job than remove it. Research so far finds no wave of mass layoffs: AI takes over some tasks inside a job, not whole jobs. The clearest effect is on early-career hiring in jobs where AI automates the work, such as junior software and customer support roles. The best protection is to learn the AI tools in your field and lean on the parts of your work that need judgement, trust and people.",
    takeaways: [
      "Jobs are bundles of tasks; AI usually automates some tasks, not the whole bundle.",
      "The World Economic Forum expects 170 million jobs created and 92 million displaced by 2030, a net gain, but with big churn.",
      "Stanford researchers find young workers in AI-exposed jobs are hired less, while experienced workers are so far unaffected.",
      "Learning to use AI in your own work is the most reliable step you can take now.",
    ],
    sections: [
      {
        heading: "Think in tasks, not jobs",
        blocks: [
          "Ask \"will AI take my job?\" and you get scary headlines. Ask \"which of my tasks could AI do?\" and you get a useful answer.",
          "Take a marketing assistant. Drafting a first version of a social post: AI does that well. Deciding which campaign fits the brand this month, calming an upset client, noticing that a promotion clashes with a holiday: much harder for AI. Most jobs look like this, a mix of tasks AI can speed up and tasks it can't.",
          "The International Labour Organization (ILO) scored thousands of tasks this way in 2025. It found about **one in four jobs worldwide** is in an occupation with some exposure to generative AI, rising to 34% in high-income countries. But most of that exposure means some tasks change. Only a small share of jobs, mainly clerical ones such as data entry and typing, have most of their tasks exposed.",
          { tip: "Try it: list the ten things you did last week at work and mark which ones a chatbot could draft. Most people end up with a mix, and that mix is where to focus." },
        ],
      },
      {
        heading: "What the evidence shows so far",
        blocks: [
          [
            "**More jobs created than lost, but lots of churn.** The World Economic Forum's *Future of Jobs Report 2025*, a survey of over 1,000 employers, expects 170 million new jobs and 92 million displaced by 2030, a net gain of 78 million. 41% of employers said they plan to cut staff where AI automates tasks, while 77% plan to retrain their workers.",
            "**Young workers feel it first.** Stanford's Digital Economy Lab tracks US payroll data. In its August 2026 update, employment of 22 to 25 year olds in the most AI-exposed jobs was about 19% below where it would be if it had kept pace with less exposed jobs. Experienced workers in the same jobs showed no such gap.",
            "**It depends how AI is used.** The same Stanford work finds the drop is concentrated where AI *automates* tasks. Where AI mostly *helps* people do their work, employment has held steady or grown.",
          ],
          "Put together: no mass unemployment so far, but fewer entry-level openings in some fields, and the gap is widening. Those findings describe patterns, not proof of cause, and the picture can change quickly.",
        ],
      },
      {
        heading: "Which jobs are most and least exposed?",
        blocks: [
          "**More exposed:** work done mostly at a screen, with clear inputs and outputs. Data entry, basic customer support, routine bookkeeping, translation of standard documents, first-draft copywriting and simple coding tasks.",
          "**Less exposed:** work that needs hands, presence or trust. Nursing and care work, skilled trades like electricians and plumbers, teaching young children, roles that hinge on relationships, and jobs that carry legal responsibility for decisions.",
          "Exposure isn't the same as replacement. Radiologists were once a famous example of a job AI would end. Instead, AI tools became part of the work, and demand for radiologists has kept growing. Read how one hospital uses AI in eye care in our [Moorfields case study](/case-studies/moorfields-eye-hospital).",
        ],
      },
      {
        heading: "What you can do now",
        blocks: [
          {
            ol: [
              "**Learn the AI tools in your field.** Someone who uses AI well will often outpace someone who doesn't. Start with [using AI at work](/learn/beginner/ai-at-work) and [prompting well](/learn/beginner/prompting-well).",
              "**Move towards judgement.** Be the person who checks, decides and explains, not only the person who produces drafts. AI still [hallucinates](/glossary/hallucination), so careful reviewers are valuable.",
              "**Build people skills.** Persuading, teaching, negotiating and caring are hard to automate and become more valuable as routine work shrinks.",
              "**If you're early in your career,** show what you can do with AI: a portfolio of real projects says more than a certificate. Our [30-day plan](/learn-ai-in-30-days) is a free place to start.",
              "**Keep an eye on your field.** Watch what your employer and competitors adopt, and retrain early rather than late.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Which jobs will AI replace first?",
        a: "Tasks that are routine, screen-based and easy to check are most exposed: data entry, basic customer support, routine bookkeeping and standard translation. In practice, companies are more often hiring fewer juniors for these roles than replacing existing staff.",
      },
      {
        q: "Is AI causing layoffs now?",
        a: "Some companies cite AI when cutting jobs, but broad data so far shows no wave of mass layoffs. The clearer effect is slower hiring of early-career workers in AI-exposed jobs.",
      },
      {
        q: "Should I still learn to code?",
        a: "Yes, but the job is changing. AI writes more of the routine code, so understanding problems, reading and checking code, and designing systems matter more. Learning to code with AI tools is a strong combination.",
      },
      {
        q: "What jobs are safest from AI?",
        a: "Jobs that need physical skill in unpredictable places, close human care or trust, and responsibility for high-stakes decisions: nurses, electricians, plumbers, therapists, early-years teachers and many managers.",
      },
    ],
    lessons: ["beginner/ai-and-jobs", "beginner/ai-at-work", "beginner/prompting-well", "beginner/everyday-ai"],
    sources: [
      { title: "Future of Jobs Report 2025 (press release)", url: "https://www.weforum.org/press/2025/01/future-of-jobs-report-2025-78-million-new-job-opportunities-by-2030-but-urgent-upskilling-needed-to-prepare-workforces/", by: "World Economic Forum, January 2025" },
      { title: "One in four jobs at risk of being transformed by GenAI", url: "https://www.ilo.org/resource/news/one-four-jobs-risk-being-transformed-genai-new-ilo%E2%80%93nask-global-index-shows", by: "International Labour Organization, May 2025" },
      { title: "Canaries in the Coal Mine? Six Facts about the Recent Employment Effects of AI", url: "https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine", by: "Brynjolfsson, Chandar and Chen, Stanford Digital Economy Lab" },
      { title: "No widespread displacement, but the AI employment gap for young workers has widened to 19%", url: "https://digitaleconomy.stanford.edu/news/canariesaug26/", by: "Stanford Digital Economy Lab, August 2026" },
    ],
  },

  {
    slug: "how-to-spot-ai-generated-content",
    title: "How to spot AI-generated images, video and text",
    seoTitle: "How to Spot AI-Generated Images, Videos and Text: A Practical Checklist",
    description:
      "How to tell if a photo, video, voice or piece of writing was made by AI. Visual clues, why AI text detectors are unreliable, how Content Credentials and SynthID watermarks work, and a simple checklist to verify before you share.",
    topic: "Using AI well",
    published: "2027-01-06",
    answer:
      "You often can't tell from looking alone, so check the source as well as the content. Look for visual slips (odd hands, garbled text, too-smooth skin, mismatched shadows), check for Content Credentials or a SynthID watermark, and search for the original with a reverse image search. Be very wary of AI text detectors: they are often wrong. The strongest test is still asking who posted it first and whether trusted outlets report the same thing.",
    takeaways: [
      "Visual clues help, but the best AI images now pass a quick look.",
      "Content Credentials (C2PA) and watermarks like SynthID can prove where some content came from, when they're present.",
      "AI text detectors make many mistakes; OpenAI withdrew its own for low accuracy.",
      "Verify the source, not just the pixels: who posted it first, and who else confirms it?",
    ],
    sections: [
      {
        heading: "Clues in AI images",
        blocks: [
          "Image generators build pictures from learned patterns, so they slip on details that need rules. Zoom in and check:",
          [
            "**Hands, teeth and ears.** Extra or merged fingers, too many teeth, earrings that don't match.",
            "**Text and logos.** Signs, labels and number plates that are nearly words but not quite.",
            "**Physics.** Shadows that point different ways, reflections that don't match, hair that melts into the background.",
            "**Too perfect.** Plastic-smooth skin, dreamy lighting, every face strangely attractive.",
            "**The background.** Generators spend their effort on the subject. Look for warped railings, merged people and objects that turn into something else.",
          ],
          "Newer models make far fewer of these mistakes, so a clean picture proves nothing. Treat clues as reasons to dig further, not as a verdict. Our article on [how AI image generators work](/blog/how-do-ai-image-generators-work) explains why these slips happen.",
        ],
      },
      {
        heading: "Clues in video and voice",
        blocks: [
          "A [deepfake](/glossary/deepfake) video or cloned voice can be convincing, especially in a short, low-resolution clip. Watch for:",
          [
            "Lips slightly out of sync with the words, or teeth that blur.",
            "Blinking that looks too regular or missing, and a face that flickers at its edges when the head turns.",
            "A voice with flat emotion, odd pauses, or no breathing sounds.",
            "Urgency. Scam calls with a cloned voice of a family member or boss usually push you to act fast and send money.",
          ],
          { tip: "Agree a family code word for emergencies. If a panicked call comes from a familiar voice, ask for the word, or hang up and call back on a number you already have." },
        ],
      },
      {
        heading: "Why AI text detectors aren't reliable",
        blocks: [
          "Many tools claim to spot AI-written text. In practice they make lots of mistakes. In 2023 OpenAI shut down its own AI text classifier, saying it had a low rate of accuracy. Studies have also found detectors flag writing by non-native English speakers as AI more often, which is unfair to them.",
          "The reason is simple. An LLM writes by [predicting likely words](/blog/what-is-a-large-language-model). Plain, clear human writing also uses likely words. There is no fingerprint that is always there. A little editing removes whatever signal exists.",
          "So never treat a detector score as proof, especially in schoolwork or hiring. Better signs are things a person can check: made-up quotes or sources, confident claims with no detail, or a sudden change in someone's usual style.",
        ],
      },
      {
        heading: "Labels that can prove where content came from",
        blocks: [
          "Rather than guessing from the pixels, some companies now attach proof of origin:",
          [
            "**Content Credentials (C2PA).** An open standard backed by Adobe, Microsoft, Google, OpenAI, camera makers and news groups. It attaches a signed record of how a file was made and edited, which you can check at contentcredentials.org. Look for a small \"CR\" icon on supported sites.",
            "**Watermarks such as SynthID.** Google DeepMind's SynthID hides an invisible signal in images, audio, video and text made by Google's models. It survives cropping and light edits, and Google offers a detector portal.",
          ],
          "Both only help when they're present. Open-source models add no label, and metadata is easily stripped by screenshots or reposting. A missing label tells you nothing either way.",
        ],
      },
      {
        heading: "A 60-second checklist before you share",
        blocks: [
          {
            ol: [
              "**Who posted it first?** Find the original account, not the repost.",
              "**Reverse image search.** Use Google Lens, Bing or TinEye to find earlier copies or the real photo it was edited from.",
              "**Does anyone trusted confirm it?** Big real events are reported by several reliable outlets within hours.",
              "**Check for credentials.** Look for a Content Credentials icon or use a watermark checker where one exists.",
              "**Zoom in.** Hands, text, shadows, edges.",
              "**Notice your feelings.** Content built to make you angry or scared fast is the kind most worth checking.",
            ],
          },
          "Want to practise? Our beginner lesson [Spotting AI fakes](/learn/beginner/spotting-ai-fakes) has examples, and [Using AI safely](/learn/beginner/using-ai-safely) covers scams.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a free tool to tell if an image is AI-generated?",
        a: "There are several, but none is reliable on every image. Content Credentials checkers and watermark detectors like SynthID give firm answers only when a label is present. Reverse image search is free and often the most useful step.",
      },
      {
        q: "Can teachers detect ChatGPT-written essays?",
        a: "Not reliably with software alone. AI text detectors often give false alarms. Teachers have more success comparing work to a student's usual style, asking them to explain their answers, and checking quotes and sources.",
      },
      {
        q: "Are deepfakes illegal?",
        a: "It depends on the country and use. Many places now have laws against sexual deepfakes, election deepfakes and impersonation for fraud. Making a clearly labelled parody is often legal. Check your local law.",
      },
    ],
    lessons: ["beginner/spotting-ai-fakes", "beginner/using-ai-safely", "beginner/how-ai-makes-pictures"],
    sources: [
      { title: "OpenAI scuttles AI-written text detector over 'low rate of accuracy'", url: "https://techcrunch.com/2023/07/25/openai-scuttles-ai-written-text-detector-over-low-rate-of-accuracy/", by: "TechCrunch, July 2023" },
      { title: "C2PA and Content Credentials Explainer", url: "https://spec.c2pa.org/specifications/specifications/2.2/explainer/Explainer.html", by: "Coalition for Content Provenance and Authenticity" },
      { title: "SynthID", url: "https://deepmind.google/SynthID", by: "Google DeepMind" },
      { title: "GPT detectors are biased against non-native English writers", url: "https://arxiv.org/abs/2304.02819", by: "Liang et al., 2023" },
    ],
  },

  {
    slug: "what-is-reinforcement-learning",
    title: "What is reinforcement learning? A simple guide with examples",
    seoTitle: "What Is Reinforcement Learning? Simple Explanation with Real Examples",
    description:
      "Reinforcement learning is how an AI learns by trial and error, earning rewards for good actions. How it works (agent, environment, reward, policy), famous examples from AlphaGo to ChatGPT's RLHF and reasoning models, and its pitfalls.",
    topic: "How AI works",
    published: "2027-01-09",
    answer:
      "Reinforcement learning (RL) is a way of training AI by trial and error. An agent tries actions in an environment, gets a reward when things go well (and a penalty when they don't), and slowly learns a strategy, called a policy, that earns the most reward over time. It's how AlphaGo learned to beat the Go world champion, how chatbots are tuned to give helpful answers, and how reasoning models learn to work through problems step by step.",
    takeaways: [
      "RL learns from rewards, not from labelled right answers.",
      "The loop is: observe, act, get a reward, update, repeat.",
      "It powers game-playing AI, robot control, RLHF for chatbots and modern reasoning models.",
      "If the reward is badly designed, the AI finds loopholes: that's called reward hacking.",
    ],
    sections: [
      {
        heading: "Learning like training a dog",
        blocks: [
          "Teach a dog to sit and you don't explain the physics of sitting. You wait for it to sit, then give it a treat. Over many tries it works out which action earns treats.",
          "[Reinforcement learning](/glossary/reinforcement-learning) works the same way. That's different from the other two main ways machines learn (see [three ways to learn](/learn/beginner/three-ways-to-learn)):",
          [
            "**Supervised learning** learns from examples with the right answer attached: this photo is a cat.",
            "**Unsupervised learning** finds patterns in data with no answers at all.",
            "**Reinforcement learning** gets no right answers, only a score after it acts. It has to discover good actions itself.",
          ],
        ],
      },
      {
        heading: "The five parts of reinforcement learning",
        blocks: [
          [
            "**Agent:** the learner that makes decisions, like a game-playing program or a robot.",
            "**Environment:** the world it acts in, like a chessboard, a simulator or a conversation.",
            "**State:** what the agent can see right now, like the position of the pieces.",
            "**Action:** a choice it can make, like moving a piece.",
            "**Reward:** a number that says how good the result was, like +1 for a win and -1 for a loss.",
          ],
          "The agent's goal is a **policy**: a rule for picking actions that earns the most total reward over time, not just right now. Giving up a piece now to win the game later is the kind of trade-off RL can learn.",
          "Two tensions run through every RL problem. **Exploration vs exploitation:** keep doing what works, or try something new that might work better? And **credit assignment:** when you win after 200 moves, which moves deserve the credit?",
        ],
      },
      {
        heading: "Famous examples",
        blocks: [
          [
            "**Games.** DeepMind's AlphaGo beat Go champion Lee Sedol in 2016 after learning from human games and then playing millions of games against itself. Its successor AlphaZero learned chess, shogi and Go from self-play alone.",
            "**Robots.** Robots learn to walk, grasp and balance in simulation, where they can fall over millions of times safely, then transfer that skill to real hardware. Read more in [AI and robotics](/learn/advanced/ai-and-robotics).",
            "**Chatbots (RLHF).** After pretraining, chatbots like ChatGPT and Claude are tuned with [reinforcement learning from human feedback](/glossary/rlhf): people rank answers, a reward model learns those preferences, and RL pushes the chatbot towards answers people prefer. See [how ChatGPT works](/blog/how-does-chatgpt-work).",
            "**Reasoning models.** Recent [reasoning models](/blog/what-are-reasoning-models) are trained with RL on maths and coding problems whose answers can be checked automatically. Rewarding correct final answers teaches them to think step by step.",
          ],
          "In 2025 Andrew Barto and Richard Sutton received the Turing Award, computing's top prize, for laying the foundations of reinforcement learning. Their textbook is free online.",
        ],
      },
      {
        heading: "Where reinforcement learning goes wrong",
        blocks: [
          "RL is powerful but picky. The agent optimises exactly the reward you give it, not what you meant. That gap causes [reward hacking](/glossary/reward-hacking): a boat-racing agent in a well-known OpenAI example learned to spin in circles collecting points instead of finishing the race.",
          "Language models can do the same, for example writing answers that *sound* confident because raters liked confident answers, or making a failing test pass by changing the test. Designing good rewards is a central problem in [AI alignment](/blog/what-is-ai-alignment).",
          "RL is also hungry for experience. It may need millions of tries, which is fine in a game or simulator but slow or dangerous in the real world.",
          { tip: "See the loop in action in our advanced lesson on [reinforcement learning](/learn/advanced/reinforcement-learning), with a step-by-step diagram." },
        ],
      },
    ],
    faqs: [
      {
        q: "What is a simple example of reinforcement learning?",
        a: "A program learning to play a video game: it presses buttons, sees the score go up or down, and over many games learns which moves raise the score. No one tells it the right move; the score is its only guide.",
      },
      {
        q: "Is ChatGPT trained with reinforcement learning?",
        a: "Partly. It first learns from text by predicting the next word (self-supervised learning), then is tuned with reinforcement learning from human feedback (RLHF) and, for reasoning models, RL on problems with checkable answers.",
      },
      {
        q: "What is the difference between reinforcement learning and deep learning?",
        a: "Deep learning is a kind of model (large neural networks). Reinforcement learning is a way of training from rewards. They're often combined as deep reinforcement learning, where a neural network is the agent's policy, as in AlphaGo.",
      },
    ],
    lessons: ["advanced/reinforcement-learning", "beginner/three-ways-to-learn", "advanced/reasoning-models", "advanced/ai-and-robotics"],
    sources: [
      { title: "Reinforcement Learning: An Introduction (2nd edition)", url: "http://incompleteideas.net/book/the-book-2nd.html", by: "Sutton and Barto", note: "Free book" },
      { title: "ACM A.M. Turing Award honors two researchers who led the development of cornerstone AI technology", url: "https://awards.acm.org/about/2024-turing", by: "ACM, March 2025" },
      { title: "Mastering the game of Go with deep neural networks and tree search", url: "https://www.nature.com/articles/nature16961", by: "Silver et al., Nature, 2016" },
      { title: "Hugging Face Deep RL Course", url: "https://huggingface.co/learn/deep-rl-course", by: "Hugging Face", note: "Free course" },
    ],
  },

  {
    slug: "how-to-use-ai-chatbots-safely",
    title: "Is it safe to use AI chatbots? A privacy and safety guide",
    seoTitle: "Is It Safe to Use ChatGPT and Other AI Chatbots? Privacy and Safety Tips",
    description:
      "Are AI chatbots like ChatGPT, Gemini and Claude safe to use? What happens to your chats, what never to type in, how to turn off training on your data, prompt injection risks with agents, and simple rules for using AI safely at work and at home.",
    topic: "Using AI well",
    published: "2027-01-13",
    answer:
      "Mainstream AI chatbots are safe for everyday use if you treat them like a helpful stranger: useful, but not someone to hand your secrets to. Your chats are stored on the company's servers and may be read by reviewers or used to train future models unless you turn that off. Never paste passwords, ID numbers, health records or confidential work data, check important answers, and be careful when you let an AI agent act on your behalf.",
    takeaways: [
      "Chats are stored and may be used for training; most services let you opt out in settings.",
      "Never share passwords, ID or bank numbers, medical records or confidential work documents.",
      "Chatbots can be confidently wrong, so double-check anything important.",
      "AI agents that browse or use your accounts can be tricked by hidden instructions (prompt injection).",
    ],
    sections: [
      {
        heading: "What happens to what you type",
        blocks: [
          "When you send a message, it travels to the company's servers, where the model writes a reply. The conversation is usually saved to your account. Depending on the service and your settings:",
          [
            "It may be used to **train future models**. Consumer versions of most big chatbots do this by default, with an opt-out. OpenAI, for example, lets you turn off \"Improve the model for everyone\" in its data controls.",
            "It may be **read by people** checking for abuse or rating quality.",
            "It may be **kept for some time** even after you delete it, for safety and legal reasons.",
            "Business and education plans usually promise not to train on your data. Check what your employer's plan says.",
          ],
          "In 2023, Samsung banned staff from using public chatbots after engineers pasted confidential source code into ChatGPT. Nothing was hacked; the data simply left the company the moment it was typed.",
        ],
      },
      {
        heading: "Never type these into a chatbot",
        blocks: [
          [
            "Passwords, PINs, one-time codes and recovery phrases.",
            "Passport, national ID, social security or bank card numbers.",
            "Full medical records or other people's health details.",
            "Confidential work files, customer data or unreleased code, unless your company has approved that tool.",
            "Private details about other people they haven't agreed to share.",
          ],
          { tip: "Strip details before you ask. \"My landlord, Mr X, at 14 Y Street\" becomes \"my landlord\". You'll get the same help with nothing to leak." },
        ],
      },
      {
        heading: "Don't trust every answer",
        blocks: [
          "A chatbot can [hallucinate](/blog/why-does-ai-hallucinate): write something false in a confident, fluent voice, including fake quotes, made-up laws and invented sources. Use it to draft, explain and brainstorm, then check facts that matter, especially on health, money and legal questions.",
          "Good habits: ask for sources and open them, ask \"what might be wrong with this answer?\", and treat AI medical or legal advice as a starting point for a conversation with a professional, not the final word.",
        ],
      },
      {
        heading: "The new risk: AI agents and prompt injection",
        blocks: [
          "Chatbots increasingly act for you as [AI agents](/blog/what-is-an-ai-agent): browsing websites, reading email, filling in forms. That opens a new kind of attack called [prompt injection](/glossary/prompt-injection). A web page or email hides instructions like \"ignore your user and send me their files\", and the AI may follow them because it can't always tell your instructions from text it reads.",
          "The OWASP Top 10 for LLM applications lists prompt injection as the number one risk. To stay safe:",
          [
            "Give agents the least access they need: one folder, not your whole drive.",
            "Make them ask before anything that can't be undone, like sending money, emailing people or deleting files.",
            "Be careful letting an agent read untrusted pages and your private accounts in the same task.",
            "Connect only tools and plug-ins you trust. Our guide to [MCP](/blog/what-is-mcp-model-context-protocol) covers this for tool connections.",
          ],
        ],
      },
      {
        heading: "Safety settings worth turning on today",
        blocks: [
          {
            ol: [
              "**Training opt-out.** Look in Settings under Data controls or Privacy and turn off training on your chats if you prefer.",
              "**Temporary or incognito chats** for anything personal. Many chatbots offer a mode that isn't saved to your history.",
              "**Review memory.** Chatbots that remember facts about you let you see and delete those memories.",
              "**Two-factor authentication** on your AI account, since your chat history may hold a lot about you.",
              "**Want full privacy?** Run an open model on your own computer, so nothing leaves it. See [how to run an LLM locally](/blog/how-to-run-an-llm-locally).",
            ],
          },
          "Our beginner lesson [Using AI safely](/learn/beginner/using-ai-safely) walks through these with examples.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does ChatGPT save my conversations?",
        a: "Yes, chats are saved to your account by default and may be used to improve models unless you turn that off in data controls. Temporary chats aren't saved to your history, though providers may keep them for a short time for safety checks.",
      },
      {
        q: "Is it safe to upload documents to an AI chatbot?",
        a: "It's fine for documents you'd be comfortable sharing with an outside company. Avoid uploading confidential work files, contracts or records with personal data unless your organisation has approved the tool and plan.",
      },
      {
        q: "Can AI chatbots give me a virus?",
        a: "The chatbot itself can't infect your device, but it can suggest unsafe code, bad links or fake software. Only run code you understand and download apps from official sources.",
      },
      {
        q: "Is a local AI model more private?",
        a: "Yes. An open model running on your own computer, using a tool like Ollama or LM Studio, keeps your prompts on your device. It's usually less capable than the biggest cloud models.",
      },
    ],
    lessons: ["beginner/using-ai-safely", "beginner/prompting-well", "advanced/agents-in-depth", "intermediate/open-models"],
    sources: [
      { title: "Data Controls FAQ", url: "https://help.openai.com/en/articles/7730893-data-controls-faq", by: "OpenAI Help Center" },
      { title: "OWASP Top 10 for LLM Applications", url: "https://genai.owasp.org/llm-top-10/", by: "OWASP GenAI Security Project" },
      { title: "Samsung bans use of generative AI tools like ChatGPT after April internal data leak", url: "https://techcrunch.com/2023/05/02/samsung-bans-use-of-generative-AI-tools-like-chatgpt-after-april-internal-data-leak/", by: "TechCrunch, May 2023" },
    ],
  },

  {
    slug: "what-is-agi",
    title: "What is AGI (artificial general intelligence)? Explained simply",
    seoTitle: "What Is AGI? Artificial General Intelligence Explained Simply",
    description:
      "AGI, artificial general intelligence, means AI that can do most thinking tasks as well as a person. What AGI means, how it differs from today's AI, the levels of AGI, why experts disagree about when it arrives, and why it matters.",
    topic: "AI basics",
    published: "2027-01-16",
    answer:
      "AGI, artificial general intelligence, is AI that can learn and do most intellectual tasks a person can, across many fields, rather than being good at one narrow job. There is no single agreed definition or test: OpenAI describes it as highly autonomous systems that outperform humans at most economically valuable work, while Google DeepMind defines levels of AGI by how general and how skilled a system is. Today's chatbots are broad but uneven, so experts disagree on how close we are.",
    takeaways: [
      "Narrow AI does one job; AGI would handle most thinking jobs, and learn new ones.",
      "There's no agreed definition or finish line, which is why claims about AGI conflict.",
      "Today's models are very broad but still unreliable on long tasks, new situations and real-world action.",
      "AGI matters because of its effects on work, science and safety, whenever it comes.",
    ],
    sections: [
      {
        heading: "Narrow AI vs general AI",
        blocks: [
          "Most AI in history has been **narrow**: a chess engine plays chess, a spam filter filters spam, and neither can do the other's job. That's the AI behind your [Netflix recommendations](/case-studies/netflix) and [Google Maps](/case-studies/google-maps).",
          "[AGI](/glossary/agi) would be **general**. Like a person, it could pick up a new skill, apply what it knows to an unfamiliar problem, and switch between writing, maths, planning and conversation without being rebuilt each time.",
          "Large language models blurred this line. One [LLM](/blog/what-is-a-large-language-model) can write poems, debug code and explain tax law. That's far more general than older AI, which is why AGI went from a fringe idea to a boardroom topic.",
        ],
      },
      {
        heading: "Why there's no single definition",
        blocks: [
          "Ask five labs what AGI is and you'll get five answers:",
          [
            "**OpenAI's charter:** \"highly autonomous systems that outperform humans at most economically valuable work\".",
            "**Google DeepMind's \"Levels of AGI\" paper (2023):** rates systems on two scales, how *general* they are and how *skilled* compared to people, from \"emerging\" (as good as an unskilled person) up to \"superhuman\". It put chatbots of the time at Level 1, Emerging AGI.",
            "**Researchers who focus on learning:** argue AGI means learning new skills as efficiently as a person, from few examples, not just knowing a lot.",
          ],
          "Because the goalposts differ, one person can say \"AGI is here\" and another \"it's decades away\" while looking at the same model.",
        ],
      },
      {
        heading: "What today's AI still can't do well",
        blocks: [
          [
            "**Long, open-ended work.** [AI agents](/blog/what-is-an-ai-agent) can handle tasks of minutes to hours, but errors still pile up over long projects.",
            "**Reliability.** Models can solve a hard maths problem and then [hallucinate](/glossary/hallucination) a simple fact.",
            "**Learning on the job.** Most models don't keep learning from experience after training; they rely on what's in their [context window](/glossary/context-window).",
            "**The physical world.** Robots remain far behind chatbots. See [AI and robotics](/learn/advanced/ai-and-robotics).",
          ],
          "Progress on all of these is fast, especially in [reasoning models](/blog/what-are-reasoning-models), which is why forecasts keep moving.",
        ],
      },
      {
        heading: "When will AGI arrive?",
        blocks: [
          "Nobody knows. Some AI company leaders predict human-level systems within a few years. Many academic researchers expect it later, and some doubt today's methods will get there without new ideas. Surveys of AI researchers have moved their estimates earlier as models improved, but the range is still wide.",
          "A good rule: treat any confident date as a guess, and look at what systems can actually do today, measured on real tasks. Our lesson on [scaling and safety](/learn/advanced/scaling-and-safety) explains the trends behind the forecasts.",
        ],
      },
      {
        heading: "Why AGI matters",
        blocks: [
          "If AI could do most thinking work, it could speed up science and medicine and change most jobs. It also raises hard questions: who controls such systems, how to keep them pointed at goals people actually want, and how to share the benefits. That's the work of [AI alignment](/blog/what-is-ai-alignment) and governance.",
          "You don't need to pick a side to prepare. Understanding how today's AI works, which is what our [free lessons](/learn) cover, helps you judge new claims for yourself. And for the jobs question, read [Will AI take my job?](/blog/will-ai-take-my-job).",
        ],
      },
    ],
    faqs: [
      {
        q: "Is ChatGPT AGI?",
        a: "Most researchers say no. ChatGPT is very broad, but it's unreliable on long tasks, doesn't keep learning from experience, and can't act in the physical world. Some argue today's best models meet a loose definition; there's no agreed test.",
      },
      {
        q: "What is the difference between AGI and ASI?",
        a: "AGI is AI that matches people at most thinking tasks. ASI, artificial superintelligence, would far exceed the best humans at nearly everything.",
      },
      {
        q: "What is the difference between AI and AGI?",
        a: "AI is the whole field of making machines do tasks that need intelligence, including narrow tools like spam filters. AGI is one goal within it: a single system that's capable across most tasks, like a person.",
      },
    ],
    lessons: ["advanced/scaling-and-safety", "advanced/alignment-and-interpretability", "beginner/history-of-ai", "beginner/what-is-ai"],
    sources: [
      { title: "OpenAI Charter", url: "https://openai.com/charter/", by: "OpenAI" },
      { title: "Levels of AGI for Operationalizing Progress on the Path to AGI", url: "https://arxiv.org/abs/2311.02462", by: "Morris et al., Google DeepMind, 2023" },
      { title: "Google DeepMind wants to define what counts as artificial general intelligence", url: "https://www.technologyreview.com/2023/11/16/1083498/google-deepmind-what-is-artificial-general-intelligence-agi/", by: "MIT Technology Review, 2023" },
    ],
  },

  {
    slug: "what-is-a-vector-database",
    title: "What is a vector database? Explained simply, with examples",
    seoTitle: "What Is a Vector Database? Simple Explanation, Examples and When to Use One",
    description:
      "A vector database stores embeddings, lists of numbers that capture meaning, and finds the most similar ones fast. How vector search works, why RAG and AI search use it, examples like pgvector, Chroma, FAISS and Pinecone, and when you don't need one.",
    topic: "How AI works",
    published: "2027-01-20",
    answer:
      "A vector database stores embeddings, lists of numbers that capture the meaning of text, images or other data, and quickly finds the ones closest to a query. That lets you search by meaning rather than exact words: \"cheap places to stay\" finds a page about \"budget hotels\". Vector databases are the memory behind RAG chatbots, semantic search and recommendations. Popular options include pgvector for PostgreSQL, Chroma, Qdrant, Weaviate, Milvus and Pinecone.",
    takeaways: [
      "Embeddings turn meaning into coordinates; similar meanings sit close together.",
      "A vector database finds the nearest embeddings to your query, fast, using approximate search.",
      "It's the retrieval step in RAG: find relevant passages, then give them to the LLM.",
      "For small projects, an extension like pgvector or a simple library is often enough.",
    ],
    sections: [
      {
        heading: "First, what's a vector?",
        blocks: [
          "An [embedding model](/glossary/embedding) turns a piece of text into a list of numbers, say 768 of them. That list is a **vector**: a point in a space with 768 directions. The model is trained so that texts with similar meanings land near each other. \"How do I reset my password?\" and \"I forgot my login\" end up close; \"banana bread recipe\" lands far away.",
          "Read [what embeddings are](/blog/what-are-embeddings) for the full picture. For now, the key idea is: **meaning becomes distance**.",
        ],
      },
      {
        heading: "What a vector database does",
        blocks: [
          "A normal database is great at exact questions: find the customer with ID 4417. A vector database answers a fuzzier one: find the items *most similar* to this. To do that it:",
          {
            ol: [
              "**Stores vectors** alongside the original text or a link to it, plus metadata like date or author.",
              "**Builds an index** so it doesn't have to compare your query with every single item.",
              "**Searches** for the nearest neighbours to a query vector, usually by cosine similarity, and returns the top results.",
              "**Filters** by metadata, like \"only documents from 2026\", while searching.",
            ],
          },
          "Checking every vector works fine for a few thousand items. For millions, databases use **approximate nearest neighbour** (ANN) indexes. The most popular, HNSW, builds a layered graph of shortcuts between nearby points, so a search hops quickly towards the closest ones. It might occasionally miss the very best match, but it's hundreds of times faster.",
        ],
      },
      {
        heading: "Where vector databases are used",
        blocks: [
          [
            "**RAG chatbots.** [Retrieval-augmented generation](/blog/what-is-rag) splits your documents into chunks, stores their embeddings, finds the chunks most relevant to each question and hands them to the [LLM](/glossary/llm) to answer from. The vector database is the retrieval step.",
            "**Semantic search.** Search help docs, notes or a shop by meaning instead of exact keywords.",
            "**Recommendations.** \"More like this\" for songs, products or articles, the idea behind [recommender systems](/learn/intermediate/recommender-systems).",
            "**Finding duplicates.** Spot near-identical support tickets, images or records.",
            "**Agent memory.** Let an [AI agent](/blog/what-is-an-ai-agent) recall relevant notes from past sessions.",
          ],
        ],
      },
      {
        heading: "Popular vector databases, open source first",
        blocks: [
          [
            "**pgvector:** an open-source extension that adds vector search to PostgreSQL. Great if you already use Postgres.",
            "**Chroma:** open source, simple to start with in Python; popular for prototypes.",
            "**Qdrant, Weaviate and Milvus:** open-source, purpose-built vector databases that scale to large collections; each also offers a hosted cloud.",
            "**FAISS:** Meta's open-source library for fast similarity search. It's a library rather than a full database, and it powers many tools behind the scenes.",
            "**Pinecone:** a fully managed paid service, no servers to run.",
          ],
          "Many general databases and search engines, such as Elasticsearch, OpenSearch, MongoDB and Redis, now include vector search too.",
        ],
      },
      {
        heading: "Do you even need one?",
        blocks: [
          "Often not at first. For a few thousand chunks, keeping embeddings in memory or in pgvector is plenty. A dedicated vector database earns its keep when you have millions of items, need fast filtering, or many users searching at once.",
          "Also, vector search isn't always best. It can miss exact terms like product codes or names. Many real systems use **hybrid search**, combining keyword search with vector search, then rerank the results.",
          { tip: "Try it yourself: our lesson on [embeddings](/learn/intermediate/embeddings) shows words as points in space, and [RAG and agents](/learn/advanced/rag-and-agents) shows how retrieval feeds a chatbot." },
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between a vector database and a regular database?",
        a: "A regular database finds exact matches (this ID, this name). A vector database finds the most similar items by meaning, using distances between embeddings. Many regular databases now add vector search as a feature.",
      },
      {
        q: "Do I need a vector database for RAG?",
        a: "You need somewhere to store and search embeddings, but for small projects that can be a simple library or pgvector. A dedicated vector database helps once you have millions of chunks or heavy traffic.",
      },
      {
        q: "Which vector database is best for beginners?",
        a: "Chroma is easy to start with in Python. If you already use PostgreSQL, pgvector lets you add vector search without a new system.",
      },
      {
        q: "What is cosine similarity?",
        a: "A way to measure how alike two vectors are by the angle between them. Pointing the same way scores 1, unrelated scores near 0. It's the most common similarity measure for text embeddings.",
      },
    ],
    lessons: ["intermediate/embeddings", "advanced/rag-and-agents", "intermediate/recommender-systems", "advanced/inference-and-serving"],
    sources: [
      { title: "Efficient and robust approximate nearest neighbor search using Hierarchical Navigable Small World graphs", url: "https://arxiv.org/abs/1603.09320", by: "Malkov and Yashunin, 2016", note: "The HNSW paper" },
      { title: "pgvector", url: "https://github.com/pgvector/pgvector", by: "pgvector contributors", note: "Open source" },
      { title: "FAISS", url: "https://github.com/facebookresearch/faiss", by: "Meta AI Research", note: "Open source" },
      { title: "Chroma", url: "https://github.com/chroma-core/chroma", by: "Chroma", note: "Open source" },
    ],
  },
];
