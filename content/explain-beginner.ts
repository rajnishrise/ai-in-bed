import type { ExplainMap } from "./explain";

export const explainBeginner: ExplainMap = {
  "beginner/what-is-ai": {
    "🤖 Artificial Intelligence": [
      "AI is the big name for any computer that does something we'd call smart. The first attempts tried to write down every rule by hand, which breaks as soon as the world surprises you.",
      "A 1980s spam filter might block any email with \"lottery\" in it, then miss \"l0ttery\" and wrongly block your friend's message about the office lottery.",
    ],
    "📈 Machine Learning": [
      "Instead of telling the computer the rules, you show it lots of solved examples and it works the rules out for itself.",
      "You never tell your email app what spam looks like. Each time someone presses \"Report spam\", it gets one more example to learn from.",
    ],
    "🧠 Deep Learning": [
      "Deep learning is machine learning with a big stack of simple calculating layers. Each layer builds on the one before, so the stack can spot very complicated patterns.",
      "Your phone recognising your face uses deep learning: early layers find edges, later ones find eyes and noses, the last one decides \"that's you\".",
    ],
    "✨ Generative AI": [
      "Most AI sorts or predicts things. Generative AI makes new things: a paragraph, a picture, a tune, some code.",
      "Asking a chatbot for a birthday poem for your gran, or an image tool for \"a fox reading in bed\", is generative AI at work.",
    ],
    "🎯 Narrow vs. general AI": [
      "Today's AI is good at the jobs it was built and trained for and nothing else. A machine that could learn almost anything a person can is still an idea, not a product.",
      "A chess program can beat every human alive, yet it can't tell you what's in your fridge or tie a shoelace.",
    ],
  },
  "beginner/how-machines-learn": {
    "1️⃣ The model makes a guess": [
      "A model is a maths formula with lots of dials. At the start the dials are set at random, so its first answers are basically wild guesses.",
      "Imagine a new radio with every knob in a random spot. Switch it on and you mostly hear static.",
    ],
    "2️⃣ We measure the mistake": [
      "After each guess we score how wrong it was with a single number. The bigger the number, the worse the guess.",
      "Guess a house costs £200,000 when it sold for £300,000 and the score says \"way off\". Guess £295,000 and it says \"close\".",
    ],
    "3️⃣ We nudge the knobs": [
      "We work out which way to turn each dial to make the score a little smaller, then turn each one a tiny amount.",
      "It's like tuning that radio: turn a knob slightly, listen whether the static got better or worse, and keep turning the way that helps.",
    ],
    "4️⃣ Repeat… a lot": [
      "One small nudge barely helps, so we repeat guess, score and nudge over and over, through all the examples, many times.",
      "Learning to throw darts works the same way. One throw teaches you little; thousands of throws, each slightly corrected, make you good.",
    ],
    "🏋️ Training vs. using": [
      "Training is the long learning period when the dials move. Using the model afterwards is quick, and the dials stay put.",
      "Training is a chef spending years learning to cook. Inference is the chef making your dinner tonight using what they already know.",
    ],
  },
  "beginner/three-ways-to-learn": {
    "🏷️ Supervised learning": [
      "The model learns from examples that already have the answer attached, like a workbook with an answer key.",
      "Show a model thousands of photos tagged \"cat\" or \"dog\" and it learns to tag new photos by itself.",
    ],
    "🔍 Unsupervised learning": [
      "No answers are given. The model just looks at the data and finds groups or patterns that hang together.",
      "A shop's model might notice one group of customers buys nappies and coffee late at night, without anyone telling it \"new parents\" exist.",
    ],
    "🎮 Reinforcement learning": [
      "The model learns by trying things and getting points for good results and penalties for bad ones, like learning a game by playing it.",
      "A robot vacuum that learns which routes finish the room fastest, from trial and error, is learning by reinforcement.",
    ],
    "🪄 Self-supervised: the secret behind chatbots": [
      "The data makes its own quiz: hide a word, ask the model to guess it, then reveal the answer. No human has to label anything.",
      "Cover the last word of \"Twinkle, twinkle, little ___\" and guess it. Do that with billions of sentences and you get a chatbot's first stage of training.",
    ],
  },
  "beginner/neural-networks-gently": {
    "⚖️ Weights: how much each input matters": [
      "Each piece of information gets a weight that says how much it counts, and whether it pushes towards \"yes\" or towards \"no\".",
      "Picking a restaurant, price might matter a lot to you and distance only a little. Those are your personal weights.",
    ],
    "➕ Add it up, then decide": [
      "The neuron adds up all the weighted inputs plus a starting nudge (the bias), then a simple rule decides how strongly it reacts.",
      "Like a scorecard: +3 for sunshine, +2 for a friend coming, -4 for being tired. If the total is above zero, you go for the run.",
    ],
    "🥞 Layers make it powerful": [
      "One neuron is simple. Stack many in layers and each layer builds bigger ideas out of the small ones before it.",
      "Reading works like this: you see strokes, then letters, then words, then the meaning of the sentence.",
    ],
    "📏 How big are they?": [
      "The idea stays the same from small to huge. What changes is how many weights there are to learn.",
      "A digit reader is like a small village; a big chatbot is like every person on Earth counted many times over, in weights.",
    ],
  },
  "beginner/data-is-everything": {
    "🧪 Never grade with the practice questions": [
      "We keep some examples hidden during training so we can test the model on things it has truly never seen.",
      "A driving test happens on roads you didn't practise on, so passing it actually means you can drive.",
    ],
    "🗑️ Garbage in, garbage out": [
      "A model only knows what its examples teach. Mistakes in the data become mistakes in the model.",
      "If half the photos labelled \"cat\" are really foxes, the model will happily call foxes cats.",
    ],
    "⚖️ Bias in, bias out": [
      "If the examples are unfair or lopsided, the model copies that unfairness, and then repeats it thousands of times a day.",
      "A voice assistant trained mostly on one accent will keep misunderstanding people with other accents.",
    ],
    "🔢 Features": [
      "Features are the facts about each example that the model gets to look at when it makes a guess.",
      "To guess a used car's price you'd look at its age, mileage and make. Those are the features.",
    ],
  },
  "beginner/meet-llms": {
    "🧩 Tokens, not words": [
      "Chatbots don't read whole words. They read small chunks called tokens, which can be a word, part of a word or a comma.",
      "\"Bedtime\" might be one token, while a rare word like \"somnambulist\" might be split into three or four pieces.",
    ],
    "🎲 One token at a time": [
      "The chatbot writes by guessing the next chunk, adding it, and guessing again. A setting called temperature makes it play safe or take more chances.",
      "After \"Once upon a\", the safest next word is \"time\". With high temperature it might go for \"midnight\" instead.",
    ],
    "🎓 From autocomplete to assistant": [
      "First the model reads a huge amount of text and learns to continue it. Then it's trained on example conversations so it answers helpfully instead of just rambling on.",
      "Before the second step, asking \"What's the capital of France?\" might get you more quiz questions. After it, you get \"Paris\".",
    ],
    "🌫️ Hallucinations": [
      "A chatbot writes what sounds right, not what it has checked. So it can say something false with total confidence.",
      "Ask for three books on a niche topic and one title may sound perfect but not exist. Search for it before you quote it.",
    ],
    "✍️ Prompting tips that actually work": [
      "Tell it exactly what you want, show an example, ask it to think step by step when it's tricky, and keep refining the answer.",
      "\"Write a 100-word birthday message for my boss, warm but professional, like this one: …\" beats \"write a birthday message\".",
    ],
  },
  "beginner/prompting-well": {
    "1. Give context": [
      "The chatbot can't see your situation. Tell it who the answer is for and why you need it.",
      "\"Plan a dinner\" gets something generic. \"Plan a cheap vegetarian dinner for four with 30 minutes and one pan\" gets something you can cook tonight.",
    ],
    "2. Show an example": [
      "If you want a certain style, paste a sample of it. Copying what it can see is much easier than guessing what you mean.",
      "Paste two product descriptions you like and say \"write one for this lamp in the same style\".",
    ],
    "3. Say what good looks like": [
      "Say how long, what tone and what format you want, and what to leave out. One line is often enough.",
      "\"Five bullet points, friendly, no jargon, under 60 words\" tells it exactly what a good answer is.",
    ],
    "4. Ask it to think first": [
      "For tricky questions, ask it to work through the steps before it answers. Writing the steps down helps it spot its own slips.",
      "\"Work out step by step which phone plan is cheaper over two years, then give your answer\" beats just asking \"which is cheaper?\"",
    ],
    "5. Iterate, don't restart": [
      "Treat the first reply as a rough draft and steer it with short follow-ups instead of starting over.",
      "\"Shorter.\" \"More casual.\" \"Swap the second point for something about price.\" Three quick replies and it fits.",
    ],
  },
  "beginner/ai-at-work": {
    "Good at: first drafts": [
      "AI is great at getting something on the page fast. You still edit it, but you skip the blank page.",
      "Paste your messy meeting notes and ask for a tidy summary email. Fix two lines and send.",
    ],
    "Good at: translating between forms": [
      "It's good at turning information from one shape into another: notes to a table, long to short, formal to plain.",
      "Paste a dense policy paragraph and ask \"explain this like a friendly FAQ answer\".",
    ],
    "Bad at: facts you can't check": [
      "It can make up numbers, quotes and sources that look real. Use it to find and explain sources, then read them yourself.",
      "If it says \"a 2021 study found 63% of…\", ask for the link and check it before you put it in a report.",
    ],
    "Bad at: knowing your context": [
      "It doesn't know your team, your history or what your boss meant. That judgement stays with you.",
      "It might suggest a cheerful announcement for a change that you know half the team is upset about.",
    ],
    "Mind what you paste": [
      "Anything you paste may be stored by the service. Keep private or confidential information out unless your workplace allows it.",
      "Paste the structure of a spreadsheet with made-up names instead of the real customer list.",
    ],
  },
  "beginner/spotting-ai-fakes": {
    "Looking for glitches isn't enough": [
      "New AI pictures rarely have obvious mistakes, so looking real proves very little. Ask where it came from instead.",
      "A flawless photo of a celebrity at a protest means nothing until you find who took it and who first posted it.",
    ],
    "The three-question check": [
      "Ask who posted it first, whether anyone else trustworthy is reporting it, and whether it's trying to make you angry or scared.",
      "A shocking clip from an account made last week, with no news coverage, built to make you furious: pause before sharing.",
    ],
    "Voice clones and scams": [
      "A few seconds of someone's voice can be enough to fake it. Agree a family code word and call back on a number you know.",
      "\"Mum, I've lost my phone, can you send money?\" Ask for the code word, or ring their usual number.",
    ],
    "Labels and watermarks": [
      "Some tools quietly stamp their images with a record of how they were made. Seeing one helps, but missing one proves nothing.",
      "A photo with content credentials might show \"made with an AI image tool\" when you check it. A screenshot of it will have lost that record.",
    ],
  },
  "beginner/using-ai-safely": {
    "Guard your data": [
      "What you type may be saved and even read or used for training. Check the settings once and keep sensitive details out.",
      "Ask \"what could cause a rash like this?\" without adding your full name, date of birth and medical record number.",
    ],
    "Expect bias": [
      "AI learns from human writing, so it picks up human stereotypes. Watch for who gets left out or shown narrowly.",
      "Ask for \"a story about a nurse and an engineer\" and notice which one it makes a woman.",
    ],
    "Check what matters": [
      "For health, money or legal matters, use AI to understand and prepare, then check with a trusted source or a professional.",
      "Use it to list questions to ask your doctor about a new medicine, not to decide your dose.",
    ],
    "Own the decision": [
      "If you act on what the AI says, it's still your call and your responsibility. Treat it as advice, not orders.",
      "\"The chatbot said it was fine\" won't help if the email you sent based on it was wrong.",
    ],
  },
  "beginner/history-of-ai": {
    "Where it began": [
      "In 1950 Alan Turing asked whether machines could think, and suggested a chat test. In 1956 a workshop at Dartmouth gave the field its name.",
      "The Turing test is like texting a stranger: if you can't tell whether it's a person or a machine, the machine passes.",
    ],
    "Rules versus learning": [
      "Old AI tried to write every rule down by hand. Modern AI learns the rules from lots of examples instead.",
      "Writing rules for \"what makes a good joke\" is hopeless. Showing a model thousands of jokes people laughed at works far better.",
    ],
    "Why it sped up after 2012": [
      "The ideas were old. What was new was lots of internet data, fast graphics chips and better training tricks, all at once.",
      "It's like having a recipe for decades but only now getting a big kitchen, plenty of ingredients and a fast oven.",
    ],
  },
  "beginner/everyday-ai": {
    "What to watch next": [
      "Apps guess what you'll like from what you and people like you have picked before. Every play, skip and pause is a clue.",
      "Watch three baking shows and your streaming app's next row is suddenly full of cake competitions.",
    ],
    "Your phone camera": [
      "Your phone quietly takes several shots and uses AI to combine them into one better picture.",
      "A night photo that looks bright and sharp was blended from several darker, blurrier frames in a fraction of a second.",
    ],
    "Maps and travel times": [
      "Your maps app learns from past and live traffic to predict how long the trip will take, and reroutes you if something faster opens up.",
      "It knows the bridge is slow at 5:30 on weekdays, so it suggests leaving ten minutes earlier.",
    ],
  },
  "beginner/ai-and-jobs": {
    "Jobs are bundles of tasks": [
      "A job is a bundle of many tasks. AI may take over some of them, but rarely all of them.",
      "A receptionist's booking and reminders can be automated; calming a worried patient at the desk can't.",
    ],
    "Helping versus replacing": [
      "Automation means the machine does the task instead of you. Augmentation means it helps you do it better. Most AI today is the second.",
      "Spell-check doesn't replace a writer. It helps the writer catch mistakes faster.",
    ],
    "What history suggests": [
      "New technology has reshaped work many times. Some jobs shrank, which hurt, but new and often unexpected jobs appeared.",
      "Spreadsheets made hand calculation jobs vanish, yet created far more jobs in analysis and finance.",
    ],
  },
  "beginner/how-ai-makes-pictures": {
    "Learning from captioned pictures": [
      "The model studies millions of pictures with captions, and learns what words tend to look like. It learns patterns, not a photo album.",
      "After seeing many pictures captioned \"sunset\", it knows sunsets tend to be orange skies with a low glowing sun.",
    ],
    "Starting from noise": [
      "To make an image it starts with random static and cleans it up step by step, steered by your words, until a picture appears.",
      "It's like a sculptor who starts with a rough block and removes a little at a time until a fox appears.",
    ],
    "Where they still stumble": [
      "They still slip up on exact numbers, readable writing, hands and busy scenes, and they can repeat stereotypes.",
      "Ask for \"exactly seven red apples and a sign saying OPEN\" and you may get six apples and a sign saying \"OPNE\".",
    ],
    "The copyright question": [
      "Many training images were taken from the web without asking the artists. Courts are still deciding whether that's allowed, and who owns the results.",
      "Before using an AI picture on a product you sell, read the tool's terms and check your country's rules.",
    ],
  },
};
