/**
 * Case studies: how real companies use AI, as short, cited reads.
 *
 * Every factual claim carries a [n] marker that points at `sources[n - 1]`.
 * Only state what a source says; when a company hasn't said how something
 * works, say so instead of guessing. Text supports **bold**, *italic*,
 * `code` and [links](/path), as in the blog.
 * Lessons are "level/slug" keys.
 */

export type CaseSource = { title: string; by: string; date: string; url: string };

export type CaseStudy = {
  slug: string;
  company: string;
  /** Page heading, e.g. "How Netflix uses AI". */
  title: string;
  seoTitle: string;
  description: string;
  sector: string;
  /** One line for the hub card. */
  card: string;
  published: string;
  updated?: string;
  /** Hero art motifs (components/cardArt). */
  motifs: string[];
  alt: string;
  /** Four fact tiles shown first: a big value, a label, and the source number. */
  facts: { value: string; label: string; src: number }[];
  /** The 30-second version. */
  answer: string;
  problem: string[];
  /** What the AI does: one entry per system. */
  systems: { name: string; text: string; lesson?: string }[];
  timeline: { when: string; text: string; src: number }[];
  /** What it changed, and what it doesn't do. */
  results: string[];
  limits: string[];
  lessons: string[];
  sources: CaseSource[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "netflix",
    company: "Netflix",
    title: "How Netflix uses AI",
    seoTitle: "How Netflix Uses AI: Recommendations, Artwork and the $1M Prize",
    description:
      "How Netflix uses machine learning to choose what you see, from the rows on your home screen to the picture on each title, with sources.",
    sector: "Entertainment",
    card: "The rows, the order and even the poster you see are picked by models.",
    published: "2026-12-07",
    motifs: ["film", "chart", "people"],
    alt: "Line illustration of a film frame with a small chart and people, for a case study on Netflix and AI.",
    facts: [
      { value: "80%", label: "of hours streamed are influenced by recommendations", src: 1 },
      { value: "$1B+", label: "a year saved by personalisation, Netflix estimated", src: 1 },
      { value: "$1M", label: "prize paid in 2009 for a 10% better recommender", src: 2 },
      { value: "2–6 mo", label: "a typical A/B test on members before a change ships", src: 1 },
    ],
    answer:
      "Netflix uses machine learning to rank every title for every member, build the rows on the home screen, guess which shows you'll come back to, and pick the artwork you see for each title. Its own researchers wrote that recommendations influence about 80% of the hours people stream, and that personalisation saves the company more than $1 billion a year by keeping members subscribed.[1]",
    problem: [
      "A streaming service has thousands of titles but only a few seconds of your attention. Netflix's researchers wrote that a typical member loses interest after perhaps 60 to 90 seconds of choosing, having looked at 10 to 20 titles.[1] If nothing appeals by then, they may leave.",
      "Search only helps when you already know what you want. Netflix says the other roughly 80% of viewing starts from what the home screen puts in front of you, so the order of that screen matters enormously.[1]",
    ],
    systems: [
      {
        name: "A personal ranking of the whole catalogue",
        text: "The **Personalized Video Ranker** orders the entire catalogue for each member, and that order drives rows like genre rows. A separate **Top N** ranker looks only for the very best few picks, which fill rows like Top Picks.[1] This is a [recommender system](/glossary/recommender-system): it learns from what you and people with similar viewing habits watched.",
        lesson: "intermediate/recommender-systems",
      },
      {
        name: "Continue Watching that guesses your intent",
        text: "The Continue Watching row is ranked by a model that estimates whether you plan to resume something or have quietly given up on it.[1]",
      },
      {
        name: "A different poster for different people",
        text: "Netflix also personalises the artwork for each title. In a 2018 talk, its engineers described treating the choice as a **contextual bandit** problem: for each member, the system picks an image, learns from whether they press play, and balances trying new images against showing the one that works best.[3] That is the explore-versus-exploit idea from [reinforcement learning](/learn/advanced/reinforcement-learning).",
        lesson: "advanced/reinforcement-learning",
      },
      {
        name: "Testing everything on real members",
        text: "Changes are tested with A/B tests: members are split into groups for typically two to six months, and the main measures are whether people keep their subscription and how much they watch over the medium term.[1]",
      },
    ],
    timeline: [
      { when: "2006", text: "Netflix offers $1 million to anyone who can make its rating predictions 10% more accurate.[2]", src: 2 },
      { when: "2009", text: "Team BellKor wins, submitting 20 minutes before the only other team to reach 10%.[2]", src: 2 },
      { when: "2015", text: "Netflix researchers publish how the recommender works and what it is worth.[1]", src: 1 },
      { when: "2018", text: "Netflix engineers present personalised artwork chosen with contextual bandits.[3]", src: 3 },
    ],
    results: [
      "Recommendations influence about 80% of hours streamed.[1]",
      "Netflix estimated personalisation and recommendations save it more than $1 billion a year, mainly by reducing cancellations.[1]",
    ],
    limits: [
      "The $1 billion figure is Netflix's own estimate, from 2015.[1]",
      "Netflix hasn't published the exact models it uses today, so this case study describes the published systems, not every detail of the current app.",
    ],
    lessons: ["intermediate/recommender-systems", "intermediate/embeddings", "advanced/reinforcement-learning"],
    sources: [
      {
        title: "The Netflix Recommender System: Algorithms, Business Value, and Innovation",
        by: "Carlos Gomez-Uribe and Neil Hunt, ACM Transactions on Management Information Systems",
        date: "2015",
        url: "https://gwern.net/doc/reinforcement-learning/exploration/2015-gomezuribe.pdf",
      },
      { title: "Million-Dollar Netflix Prize Won", by: "IEEE Spectrum", date: "2009-09-23", url: "https://spectrum.ieee.org/amp/million-dollar-netflix-prize-won-2650252182" },
      { title: "Artwork Personalization @Netflix (talk)", by: "QCon San Francisco", date: "2018-11", url: "https://qconsf.com/sf2018/node/110208.html" },
    ],
  },
  {
    slug: "formula-1",
    company: "Formula 1",
    title: "How Formula 1 uses AI",
    seoTitle: "How F1 Uses AI: Live Race Predictions, McLaren, Williams and More",
    description:
      "How Formula 1 and its teams use AI: live predictions from 1.1 million data points a second, pit-stop forecasts, and teams working with Gemini and Claude. With sources.",
    sector: "Sport",
    card: "Hundreds of sensors, live predictions on TV, and chatbots on the pit wall.",
    published: "2026-12-07",
    motifs: ["chart", "lightning", "target"],
    alt: "Line illustration of a fast-rising chart and a target, for a case study on Formula 1 and AI.",
    facts: [
      { value: "300+", label: "sensors on each F1 car", src: 1 },
      { value: "1.1M", label: "data points sent every second", src: 1 },
      { value: "6", label: "live data insights built with AWS for race broadcasts", src: 1 },
      { value: "4", label: "teams with named AI partners: McLaren, Williams, Mercedes, Aston Martin", src: 2 },
    ],
    answer:
      "Formula 1 cars carry more than 300 sensors that send over 1.1 million data points a second.[1] F1 and AWS turn that stream into live predictions for TV, such as how many laps a chasing car needs to attack and when a driver should pit.[1] Teams use AI too: McLaren's engineers query live data in plain English with tools built on Google Gemini,[2] and Williams brought in Anthropic's Claude for work across strategy and car development.[3]",
    problem: [
      "A race is decided by split-second choices made with huge amounts of data: tyre wear, gaps, fuel and energy use, weather and what rivals might do. Engineers on the pit wall have seconds to decide.",
      "Viewers face the opposite problem: they see cars going round but can't see the strategy. F1 wanted to show fans what the numbers say, live.[1]",
    ],
    systems: [
      {
        name: "Live predictions for fans",
        text: "F1 Insights, built with AWS, include **Battle Forecast**, which predicts how many laps a chasing car needs to get within striking distance, and **Predicted Pit Stop Strategy**, which compares likely tyre and race strategies from the first lap.[1] These are prediction models trained on historical race data, the same idea as [regression](/learn/intermediate/regression): learn from the past, predict a number.",
        lesson: "intermediate/regression",
      },
      {
        name: "What-if race simulations",
        text: "**Alternative Strategy** simulates the race using timing, race pace, tyre wear, weather and track conditions to answer \"what if they had pitted earlier?\" questions.[1]",
      },
      {
        name: "Asking the data questions in plain English",
        text: "McLaren built a live data interface with Google Cloud that lets staff ask questions about session data in natural language, plus a bot that searches the FIA rulebook.[2] This is a language model connected to data, close to the [RAG](/learn/advanced/rag-and-agents) pattern.",
        lesson: "advanced/rag-and-agents",
      },
      {
        name: "AI across a whole team",
        text: "Williams announced a multi-year partnership with Anthropic in February 2026, saying Claude would work with engineers and strategists on race strategy, car development and operations.[3] Other teams have their own partners: Red Bull is developing an AI strategy agent, Mercedes uses Microsoft Azure for simulation, and Aston Martin works with Cohere and Arm.[2]",
      },
    ],
    timeline: [
      { when: "Oct 2023", text: "AWS describes the F1 Insights shown on race broadcasts, including a new Alternative Strategy feature.[1]", src: 1 },
      { when: "Feb 2026", text: "Williams partners with Anthropic to bring Claude into the team.[3]", src: 3 },
      { when: "Jun 2026", text: "McLaren shows its Gemini-powered data tools and a livery designed with Gemini.[2]", src: 2 },
    ],
    results: [
      "Fans see live predictions during races instead of guessing at strategy.[1]",
      "McLaren says comparing rivals' qualifying data used to take a lot of manual effort; its tools let staff ask for it directly.[2]",
    ],
    limits: [
      "Teams don't publish how much faster AI makes them, and the sources give no lap-time numbers.[2]",
      "Williams hasn't said exactly which jobs Claude does day to day.[3]",
      "Drivers still drive and engineers still decide. The AI tools inform the people on the pit wall.",
    ],
    lessons: ["intermediate/regression", "advanced/rag-and-agents", "advanced/agents-in-depth"],
    sources: [
      { title: "How AWS is using AI to bring Formula 1 fans closer to the race", by: "Amazon News", date: "2023-10-20", url: "https://www.aboutamazon.com/news/aws/f1-ai-insights-grand-prix" },
      { title: "Why McLaren is putting AI on its Formula 1 car", by: "Fast Company", date: "2026-06-30", url: "https://www.fastcompany.com/91566830/why-mclaren-is-putting-ai-on-its-formula-1-car" },
      { title: "Williams F1 partners with Anthropic's Claude AI", by: "VICE", date: "2026-02-04", url: "https://www.vice.com/en/article/williams-f1-partner-anthropic-claude-ai/" },
    ],
  },
  {
    slug: "spotify",
    company: "Spotify",
    title: "How Spotify uses AI",
    seoTitle: "How Spotify Uses AI: Discover Weekly and the AI DJ Explained",
    description:
      "How Spotify uses AI, from Discover Weekly, which began as an engineer's side project, to an AI DJ with a synthetic voice. With sources.",
    sector: "Music",
    card: "A side project became Discover Weekly; now an AI DJ talks between songs.",
    published: "2026-12-07",
    motifs: ["wave", "people", "chat"],
    alt: "Line illustration of a sound wave and people, for a case study on Spotify and AI.",
    facts: [
      { value: "2015", label: "Discover Weekly launched, after a 2014 side project", src: 1 },
      { value: "100M", label: "playlists refreshed every Monday", src: 1 },
      { value: "40M", label: "people using Discover Weekly by 2016", src: 1 },
      { value: "2023", label: "AI DJ launched with a synthetic voice", src: 2 },
    ],
    answer:
      "Spotify uses machine learning to recommend music you haven't heard, most famously in Discover Weekly, a playlist refreshed every Monday that started as an engineer's side project in 2014.[1] It draws on what you play, other people's playlists and even the sound of the tracks.[1] In 2023 Spotify added an AI DJ that picks music and talks about it in a synthetic voice, using OpenAI's models to help write the commentary.[2]",
    problem: [
      "Spotify has an enormous catalogue, and most of it is music you have never heard of. Finding the few new songs you'll love by hand is impossible.",
      "Engineer Edward Newett noticed that an existing album-recommendation feature wasn't used much, and thought a playlist would work better.[1]",
    ],
    systems: [
      {
        name: "Learning from billions of playlists",
        text: "Discover Weekly starts from what you already play, then finds connections to other songs and artists using other people's playlists and listening activity.[1] If many playlists put two songs side by side, they are probably related. That is [collaborative filtering](/glossary/collaborative-filtering): learning from what people do together.",
        lesson: "intermediate/recommender-systems",
      },
      {
        name: "Listening to the music itself",
        text: "Spotify also draws on web news about artists and on **spectrograms**, pictures of the audio, so it can relate songs by how they sound, not only by who played them.[1] Turning sound into a picture is the same trick speech models use, explained in the [multimodal lesson](/learn/intermediate/multimodal-models).",
        lesson: "intermediate/multimodal-models",
      },
      {
        name: "An AI DJ that talks",
        text: "The DJ picks a lineup with Spotify's recommendation technology and adds short commentary. OpenAI's generative AI helps Spotify's music editors write facts about artists, and a voice model built by Sonantic, a company Spotify bought, speaks in the voice of Xavier \"X\" Jernigan, Spotify's Head of Cultural Partnerships.[2]",
        lesson: "beginner/meet-llms",
      },
    ],
    timeline: [
      { when: "2014", text: "Edward Newett and a colleague build Discover Weekly as a side project.[1]", src: 1 },
      { when: "2015", text: "After testing with staff and 1% of users, it rolls out to all users.[1]", src: 1 },
      { when: "2016", text: "Discover Weekly has 40 million users.[1]", src: 1 },
      { when: "Feb 2023", text: "The AI DJ launches in beta in the US and Canada, then expands.[2]", src: 2 },
    ],
    results: [
      "Discover Weekly reached 40 million users within about a year of launch.[1]",
      "The weekly job grew to processing about a terabyte of new data and refreshing about 100 million playlists.[1]",
    ],
    limits: [
      "The DJ's voice is a synthetic copy of a real, consenting Spotify employee, not a person speaking live.[2]",
      "Recommenders can keep you in a bubble of the familiar. Discover Weekly removes songs you've already heard, but it still starts from your history.[1]",
    ],
    lessons: ["intermediate/recommender-systems", "intermediate/embeddings", "intermediate/multimodal-models"],
    sources: [
      { title: "The Little Hack That Could: The Story of Spotify's Discover Weekly Recommendation Engine", by: "IEEE Spectrum", date: "2016-09", url: "https://spectrum.ieee.org/amp/the-little-hack-that-could-the-story-of-spotifys-discover-weekly-recommendation-engine-2650274671" },
      { title: "Spotify debuts a new AI DJ, right in your pocket", by: "Spotify Newsroom", date: "2023-02-22", url: "https://newsroom.spotify.com/2023-02-22/spotify-debuts-a-new-ai-dj-right-in-your-pocket/" },
    ],
  },
  {
    slug: "google-maps",
    company: "Google Maps",
    title: "How Google Maps uses AI",
    seoTitle: "How Google Maps Uses AI to Predict Traffic and Arrival Times",
    description:
      "How Google Maps predicts your arrival time with graph neural networks from DeepMind, improving accuracy by up to 50% in some cities. With sources.",
    sector: "Travel",
    card: "Graph neural networks cut arrival-time errors by up to half in some cities.",
    published: "2026-12-07",
    motifs: ["compass", "network", "globe"],
    alt: "Line illustration of a compass and a network of connected points, for a case study on Google Maps and AI.",
    facts: [
      { value: "97%+", label: "of trips already had accurate arrival times before the upgrade", src: 1 },
      { value: "Up to 50%", label: "fewer arrival-time errors in cities like Sydney and Tokyo", src: 1 },
      { value: "51%", label: "improvement in Taichung, the biggest in the study", src: 1 },
      { value: "2020", label: "DeepMind's model went into Google Maps", src: 1 },
    ],
    answer:
      "Google Maps predicts how long a trip will take by combining live traffic with historical patterns.[1] In 2020 DeepMind and Google added a **graph neural network** that treats the road network as connected points and learns how traffic flows between them. Google Maps was already accurate for over 97% of trips, and the new model cut the remaining errors by up to 50% in cities such as Berlin, Jakarta, São Paulo, Sydney, Tokyo and Washington D.C.[1]",
    problem: [
      "An arrival time has to predict the future: traffic that will be there in 20 minutes, not just now. Rush hour, a slow merge or a busy junction can add minutes that a simple speed average misses.[1]",
    ],
    systems: [
      {
        name: "Live and historical traffic",
        text: "Maps combines live traffic data for road segments with historical patterns for that road at that time of day.[1] Learning patterns from the past to predict a number is the core idea of [regression](/learn/intermediate/regression).",
        lesson: "intermediate/regression",
      },
      {
        name: "Supersegments",
        text: "The system groups neighbouring road segments that share a lot of traffic into **Supersegments**, and predicts travel time for each one.[1]",
      },
      {
        name: "A graph neural network",
        text: "Each road segment is a node in a graph, connected to the segments before and after it and at junctions. The model passes messages between neighbouring nodes, so it can learn things like delays from turning, merging and stop-and-go traffic.[1] It is a [neural network](/learn/beginner/neural-networks-gently) built for data shaped like a map.",
        lesson: "beginner/neural-networks-gently",
      },
    ],
    timeline: [
      { when: "Before 2020", text: "Maps combines live and historical traffic with machine learning; over 97% of trip estimates are accurate.[1]", src: 1 },
      { when: "Sep 2020", text: "DeepMind publishes its graph neural network work with Google Maps.[1]", src: 1 },
    ],
    results: [
      "Arrival-time accuracy improved by up to 50% in several large cities, from 16% in London and Copenhagen to 51% in Taichung.[1]",
      "Better travel-time predictions also improve which route Maps suggests, because routes are ranked by predicted time.[1]",
    ],
    limits: [
      "The improvements are on top of an already accurate system: they shrink the errors on the minority of trips that went wrong.[1]",
      "The figures are Google's own measurements.",
    ],
    lessons: ["beginner/everyday-ai", "beginner/neural-networks-gently", "intermediate/regression"],
    sources: [
      { title: "Traffic prediction with advanced Graph Neural Networks", by: "Google DeepMind", date: "2020-09-03", url: "https://deepmind.google/discover/blog/traffic-prediction-with-advanced-graph-neural-networks/" },
    ],
  },
  {
    slug: "duolingo",
    company: "Duolingo",
    title: "How Duolingo uses AI",
    seoTitle: "How Duolingo Uses AI: Birdbrain, Personal Lessons and GPT-4",
    description:
      "How Duolingo uses AI to pick exercises at the right difficulty for each learner, and GPT-4 to explain your mistakes. With sources.",
    sector: "Education",
    card: "A model called Birdbrain picks your next exercise; GPT-4 explains your mistakes.",
    published: "2026-12-07",
    motifs: ["chat", "brain", "target"],
    alt: "Line illustration of a chat bubble and a target, for a case study on Duolingo and AI.",
    facts: [
      { value: "Birdbrain", label: "the model that predicts if you'll get an exercise right", src: 1 },
      { value: "0% → 20%+", label: "of lessons personalised by Birdbrain from March to October 2020", src: 1 },
      { value: "GPT-4", label: "powers Explain My Answer and Roleplay in Duolingo Max", src: 2 },
      { value: "2023", label: "Duolingo Max launched", src: 2 },
    ],
    answer:
      "Duolingo uses a machine learning model called **Birdbrain** to estimate how well you know the material and how hard each exercise is, so it can predict whether you'll get an exercise right and build lessons at the right difficulty.[1] Since 2023 its Duolingo Max plan has also used OpenAI's GPT-4 to explain why an answer was wrong and to let you practise conversations.[2]",
    problem: [
      "Too easy and learners get bored; too hard and they give up. A fixed lesson can't be right for millions of different people at once.",
    ],
    systems: [
      {
        name: "Birdbrain: predicting your answer",
        text: "Birdbrain keeps an estimate of each learner's ability and each exercise's difficulty, and predicts the chance you'll get a given exercise right.[1] It is a prediction model learning from huge numbers of answers, a classic case of [supervised learning](/learn/beginner/three-ways-to-learn).",
        lesson: "beginner/three-ways-to-learn",
      },
      {
        name: "A session built for you",
        text: "Birdbrain's predictions feed the **Session Generator**, which picks exercises at the right difficulty for you, while a separate system tracks how well you know each word.[1] That second idea is close to the spaced repetition behind AI in Bed's own [review](/review).",
      },
      {
        name: "GPT-4 explanations and roleplay",
        text: "**Explain My Answer** gives a chat-style explanation of your mistake, and **Roleplay** lets you practise a conversation, such as ordering in a café, then gives feedback.[2] Both run on a [large language model](/learn/beginner/meet-llms).",
        lesson: "beginner/meet-llms",
      },
    ],
    timeline: [
      { when: "2020", text: "Duolingo introduces Birdbrain; by October over 20% of lessons are personalised by it.[1]", src: 1 },
      { when: "Mar 2023", text: "Duolingo Max launches with GPT-4 features on iOS in the US and some other markets.[2]", src: 2 },
    ],
    results: [
      "In Duolingo's A/B tests, lessons built with Birdbrain helped learners learn more, and learners did more lessons and came back more often.[1]",
    ],
    limits: [
      "The results are Duolingo's own A/B tests, and the post doesn't give exact percentages.[1]",
      "Language models can still give wrong explanations, which is why the GPT-4 features work inside exercises Duolingo designed.",
    ],
    lessons: ["beginner/three-ways-to-learn", "beginner/meet-llms", "intermediate/evaluating-models"],
    sources: [
      { title: "Learning how to help you learn: Introducing Birdbrain!", by: "Duolingo Blog", date: "2020-10-07", url: "https://blog.duolingo.com/learning-how-to-help-you-learn-introducing-birdbrain" },
      { title: "\"Duolingo Max\" Shows the Future of AI Education", by: "Duolingo Investor Relations", date: "2023-03-14", url: "https://investors.duolingo.com/news-releases/news-release-details/duolingo-max-shows-future-ai-education" },
    ],
  },
  {
    slug: "moorfields-eye-hospital",
    company: "Moorfields Eye Hospital",
    title: "How an NHS eye hospital uses AI to read scans",
    seoTitle: "How Moorfields Eye Hospital and DeepMind Use AI to Read Eye Scans",
    description:
      "How Moorfields Eye Hospital and DeepMind built AI that recommends the right referral for over 50 eye diseases as accurately as experts. With sources.",
    sector: "Healthcare",
    card: "AI that reads 3D eye scans and recommends referrals as accurately as experts.",
    published: "2026-12-07",
    motifs: ["eye", "layers", "shield"],
    alt: "Line illustration of an eye and stacked layers, for a case study on AI reading eye scans.",
    facts: [
      { value: "50+", label: "sight-threatening eye diseases covered", src: 1 },
      { value: "94%+", label: "of referral recommendations correct, matching experts", src: 2 },
      { value: "1,000+", label: "eye scans Moorfields receives every day", src: 1 },
      { value: "2 steps", label: "map the eye, then diagnose, so doctors can see why", src: 1 },
    ],
    answer:
      "Moorfields Eye Hospital, part of the NHS in London, worked with DeepMind on AI that reads 3D eye scans called OCT. In a 2018 study in *Nature Medicine*, it recommended the correct referral for over 50 eye diseases more than 94% of the time, as accurately as expert clinicians.[1][2] It works in two steps, mapping the eye first and diagnosing second, so doctors can see what the system based its advice on.[1]",
    problem: [
      "Moorfields receives over 1,000 OCT scans a day.[1] These 3D images of the back of the eye are hard to read without expert analysis.[1] Some conditions need treatment quickly to save sight, so knowing which scans are urgent matters.",
    ],
    systems: [
      {
        name: "Step 1: map the eye",
        text: "A **segmentation network** turns the raw scan into a map of eye tissues and signs of disease.[1] Networks that find patterns in images like this are explained in the [CNNs lesson](/learn/intermediate/cnns-and-rnns).",
        lesson: "intermediate/cnns-and-rnns",
      },
      {
        name: "Step 2: recommend a referral",
        text: "A **classification network** reads that map and recommends how urgently the patient should be seen, with a percentage that shows how confident it is.[1] That's [classification](/glossary/classification): sorting each case into a category.",
      },
      {
        name: "Built to be checked",
        text: "Because the tissue map is visible, clinicians can see the system's \"thinking\" instead of a bare answer, and the design can work with different makes of scanner.[1]",
      },
    ],
    timeline: [
      { when: "2016", text: "Moorfields and DeepMind begin their research partnership.[1]", src: 1 },
      { when: "Aug 2018", text: "Results published in Nature Medicine: expert-level referral recommendations.[1][2]", src: 1 },
    ],
    results: [
      "Correct referral recommendations more than 94% of the time, matching expert clinicians.[2]",
      "The system can flag disease features in seconds, which could help prioritise urgent patients.[1]",
    ],
    limits: [
      "These were research results. Before everyday use, the system needed to become a product and pass clinical trials and regulatory approval.[1]",
      "AI here recommends a referral; doctors make the diagnosis and decide the treatment.",
    ],
    lessons: ["intermediate/cnns-and-rnns", "intermediate/evaluating-models", "beginner/data-is-everything"],
    sources: [
      { title: "A major milestone for the treatment of eye disease", by: "Google DeepMind", date: "2018-08-13", url: "https://deepmind.google/discover/blog/a-major-milestone-for-the-treatment-of-eye-disease/" },
      { title: "Artificial intelligence equal to experts in detecting eye diseases", by: "UCL News", date: "2018-08-13", url: "https://www.ucl.ac.uk/news/2018/aug/artificial-intelligence-equal-experts-detecting-eye-diseases" },
    ],
  },
  {
    slug: "waymo",
    company: "Waymo",
    title: "How Waymo's driverless cars use AI",
    seoTitle: "How Waymo Uses AI to Drive: Sensors, Predictions and Safety Data",
    description:
      "How Waymo's self-driving cars see with lidar, cameras and radar, predict what others will do, and how their crash rates compare with human drivers. With sources.",
    sector: "Transport",
    card: "Lidar, cameras and radar, machine learning everywhere, and 271 million driverless miles.",
    published: "2026-12-07",
    motifs: ["eye", "compass", "shield"],
    alt: "Line illustration of an eye, a compass and a shield, for a case study on Waymo self-driving cars.",
    facts: [
      { value: "271M", label: "rider-only miles driven, through June 2026", src: 1 },
      { value: "95%", label: "fewer serious-injury crashes than the human benchmark", src: 1 },
      { value: "82%", label: "fewer injury-causing crashes", src: 1 },
      { value: "300 m", label: "how far its lidar can map objects", src: 2 },
    ],
    answer:
      "Waymo's cars drive themselves with lidar, cameras and radar, and machine learning runs through every major part of the software: seeing the road, predicting what other people will do, and planning the car's moves.[2] By June 2026 they had driven over 271 million miles with no human driver, and Waymo reports 95% fewer serious-injury crashes and 82% fewer injury-causing crashes than human drivers over the same kind of roads.[1]",
    problem: [
      "Driving means constantly guessing what cyclists, pedestrians and other drivers will do next, in rain, at night and around things you can't fully see.",
    ],
    systems: [
      {
        name: "Seeing with three kinds of sensor",
        text: "**Lidar** builds a 3D map of objects up to 300 metres away in any light, **cameras** read details like traffic-light colours, and **radar** tracks speed and works in fog, rain and snow. Combining them is called sensor fusion.[2]",
      },
      {
        name: "Predicting other road users",
        text: "Machine learning models predict how others will move, and the system reasons about what it can't see, such as a car hidden behind a truck.[2] Waymo says the car doesn't \"outdrive what it can see\".[2]",
        lesson: "advanced/ai-and-robotics",
      },
      {
        name: "Planning the drive",
        text: "Planning, deciding the car's own path and speed, also uses machine learning models.[2] Sense, plan, act is the loop explained in the [robotics lesson](/learn/advanced/ai-and-robotics).",
        lesson: "advanced/ai-and-robotics",
      },
    ],
    timeline: [
      { when: "2021", text: "Waymo describes its sensors and perception, with over 20 million autonomous miles of experience.[2]", src: 2 },
      { when: "2025", text: "A peer-reviewed study compares crash rates over 56.7 million rider-only miles with human benchmarks.[3]", src: 3 },
      { when: "Jun 2026", text: "Rider-only miles pass 271 million across Phoenix, San Francisco, Los Angeles, Austin and Atlanta.[1]", src: 1 },
    ],
    results: [
      "95% fewer serious-injury-or-worse crashes, 82% fewer injury-causing crashes and 82% fewer crashes with airbag deployments than the human benchmark, through June 2026.[1]",
      "Waymo's methods have been published in a peer-reviewed journal, so others can check how the comparison is made.[3]",
    ],
    limits: [
      "The headline numbers are published by Waymo and compare against estimated human crash rates on similar roads.[1]",
      "Waymo operates in specific cities it has mapped and tested, not everywhere.[1]",
    ],
    lessons: ["advanced/ai-and-robotics", "intermediate/cnns-and-rnns", "advanced/reinforcement-learning"],
    sources: [
      { title: "Waymo Safety Impact", by: "Waymo", date: "data through 2026-06", url: "https://waymo.com/safety/impact" },
      { title: "The Waymo Driver Handbook: Perception", by: "Waymo Blog", date: "2021-10", url: "https://waymo.com/blog/2021/10/the-waymo-driver-handbook-perception" },
      { title: "Comparison of Waymo Rider-Only crash rates by crash type to human benchmarks at 56.7 million miles", by: "Peer-reviewed study, indexed on PubMed", date: "2025", url: "https://pubmed.ncbi.nlm.nih.gov/40378124/" },
    ],
  },
  {
    slug: "amazon-warehouses",
    company: "Amazon",
    title: "How Amazon uses AI in its warehouses",
    seoTitle: "How Amazon Uses AI in Warehouses: 1 Million Robots and DeepFleet",
    description:
      "How Amazon coordinates over a million warehouse robots with DeepFleet, a generative AI model that cut robot travel time by 10%. With sources.",
    sector: "Retail and logistics",
    card: "A million robots, coordinated by a generative AI model like city traffic control.",
    published: "2026-12-07",
    motifs: ["robot", "gears", "grid"],
    alt: "Line illustration of a robot, gears and a grid, for a case study on Amazon warehouse AI.",
    facts: [
      { value: "1M", label: "robots deployed, reached in July 2025", src: 1 },
      { value: "10%", label: "less robot travel time with DeepFleet", src: 1 },
      { value: "300+", label: "facilities in Amazon's network", src: 1 },
      { value: "700K+", label: "employees upskilled since 2019", src: 1 },
    ],
    answer:
      "In July 2025 Amazon deployed its millionth warehouse robot and announced **DeepFleet**, a generative AI model that coordinates how robots move around its fulfilment centres, much like a city's traffic control system.[1] Amazon says DeepFleet makes the robot fleet's travel about 10% more efficient, which should mean faster, cheaper deliveries.[1]",
    problem: [
      "In a big warehouse, thousands of robots carry shelves and packages at once. If they wait at crossings or take long routes, orders slow down, like traffic jams in a city.[1]",
    ],
    systems: [
      {
        name: "DeepFleet: a foundation model for robot traffic",
        text: "DeepFleet is trained on Amazon's own data about how inventory moves through its warehouses, using AWS tools including SageMaker.[1] Like a language model learns patterns in text, it learns patterns in robot movement, then plans routes for the fleet.",
        lesson: "advanced/ai-and-robotics",
      },
      {
        name: "Robots and people together",
        text: "Amazon pairs the robots with training: it says more than 700,000 employees have been upskilled through its programmes since 2019.[1] The jobs-and-tasks view of automation is covered in the lesson [Will AI take my job?](/learn/beginner/ai-and-jobs)",
        lesson: "beginner/ai-and-jobs",
      },
    ],
    timeline: [
      { when: "Jul 2025", text: "Amazon's millionth robot arrives at a fulfilment centre in Japan; DeepFleet is announced.[1]", src: 1 },
    ],
    results: ["Robot fleet travel time improved by 10%, according to Amazon.[1]"],
    limits: [
      "The 10% figure is Amazon's own and the company hasn't published the model's details.[1]",
      "Robots and AI change warehouse jobs: some tasks move to machines while people take on others. Amazon's upskilling numbers are its own.[1]",
    ],
    lessons: ["advanced/ai-and-robotics", "beginner/ai-and-jobs", "advanced/agents-in-depth"],
    sources: [
      { title: "Amazon deploys its 1 millionth robot and releases a generative AI model", by: "Amazon News", date: "2025-07-01", url: "https://www.aboutamazon.com/news/operations/amazon-million-robots-ai-foundation-model" },
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

/** All readable text of a case study, for word counts and search. */
export const caseText = (c: CaseStudy) =>
  [c.answer, ...c.problem, ...c.systems.map((s) => `${s.name} ${s.text}`), ...c.timeline.map((t) => t.text), ...c.results, ...c.limits].join(" ");

export const caseMinutes = (c: CaseStudy) => Math.max(3, Math.round(caseText(c).split(/\s+/).length / 130));

/** One case study as Markdown with its numbered sources, for llms-full.txt. */
export const caseMarkdown = (c: CaseStudy, url: string) =>
  [
    `## ${c.title}`,
    `Source: ${url}`,
    c.answer,
    c.facts.map((f) => `- **${f.value}** ${f.label} [${f.src}]`).join("\n"),
    "### The problem",
    ...c.problem,
    "### How the AI works",
    c.systems.map((s) => `- **${s.name}:** ${s.text}`).join("\n"),
    "### Timeline",
    c.timeline.map((t) => `- ${t.when}: ${t.text}${t.text.includes(`[${t.src}]`) ? "" : ` [${t.src}]`}`).join("\n"),
    "### Results",
    c.results.map((r) => `- ${r}`).join("\n"),
    "### Limits",
    c.limits.map((r) => `- ${r}`).join("\n"),
    "### Sources",
    c.sources.map((s, i) => `${i + 1}. [${s.title}](${s.url}), ${s.by}, ${s.date}`).join("\n"),
  ].join("\n\n");
