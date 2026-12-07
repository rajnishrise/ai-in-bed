import type { ExplainMap } from "./explain";

export const explainIntermediate: ExplainMap = {
  "intermediate/regression": {
    "📏 Linear regression": [
      "You predict a number by giving each input a weight and adding them up. Training finds the weights that make those predictions closest to the real answers.",
      "A taxi fare is a fixed starting charge plus a price per mile. Linear regression could learn both numbers from a pile of old receipts.",
    ],
    "📐 Measuring fit: Mean Squared Error": [
      "For every prediction, measure how far off it was, square it so big misses count extra, then take the average. Lower means a better fit.",
      "Missing by 2 costs 4 points, but missing by 10 costs 100. One wild guess hurts far more than several small slips.",
    ],
    "🔀 Logistic regression (it's for classification!)": [
      "It works out a score like linear regression, then squashes it into a number between 0 and 1 that you read as a chance of \"yes\".",
      "A score of 3 might become 0.95: \"95% likely this email is spam\". A score of -3 becomes 0.05.",
    ],
    "🔗 The link to neural networks": [
      "One neuron with a squashing step is exactly logistic regression. A neural network is just lots of them wired together.",
      "If logistic regression is a single Lego brick, a neural network is a whole Lego castle built from the same brick.",
    ],
  },
  "intermediate/gradient-descent": {
    "📐 The gradient": [
      "The gradient tells you which way is uphill for the error. So you step the other way, downhill, to make the error smaller.",
      "Lost on a foggy hill and want the valley? Feel which way the ground rises under your feet, then walk the opposite way.",
    ],
    "👟 The learning rate": [
      "The learning rate is how big each step is. Too small and training crawls; too big and you overshoot and bounce around.",
      "Parking a car: tiny nudges take forever, but flooring it means you fly past the space.",
    ],
    "🎒 Mini-batches (SGD)": [
      "Instead of checking every example before each step, check a small random handful. Steps are rougher but far quicker.",
      "To judge a big pot of soup you taste a spoonful, not the whole pot, then adjust the seasoning.",
    ],
    "🚀 Fancier optimisers": [
      "Momentum keeps you rolling in a direction that keeps working. Adam gives every weight its own step size. Both usually reach the bottom faster.",
      "Momentum is a sledge that picks up speed down a steady slope instead of stopping to check after every metre.",
    ],
  },
  "intermediate/overfitting": {
    "😴 Underfitting": [
      "The model is too simple to see the pattern, so it does badly even on the examples it trained on.",
      "Trying to describe a winding road with one straight line: it's wrong almost everywhere.",
    ],
    "🤓 Overfitting": [
      "The model memorised its training examples, quirks and all, so it looks perfect in practice and fails on anything new.",
      "A student who memorised last year's answers aces that paper but freezes when the questions change.",
    ],
    "🛡️ Ways to fight overfitting": [
      "Give it more or more varied examples, keep the model from getting too complicated, and stop training once results on unseen data stop improving.",
      "Flipping and cropping cat photos gives the model \"new\" cats, so it learns cats in general instead of those exact pictures.",
    ],
    "⚖️ The bias–variance trade-off": [
      "Too simple and the model is stubbornly wrong. Too complex and it jumps at every bit of noise. The best models sit in between.",
      "A weather guess of \"always 15°C\" is too simple; one that changes wildly with every gust of wind is too jumpy.",
    ],
  },
  "intermediate/evaluating-models": {
    "🔲 The four boxes": [
      "Every yes-or-no guess lands in one of four boxes: right yes, right no, false alarm or miss. Counting them shows how the model really behaves.",
      "A smoke alarm that rings for burnt toast is a false alarm. One that stays silent during a real fire is a miss.",
    ],
    "🎯 Precision": [
      "Of everything the model flagged, how much was actually right? High precision means few false alarms.",
      "If your spam filter binned 100 emails and 98 really were spam, precision is 98%.",
    ],
    "🕸️ Recall": [
      "Of all the real cases out there, how many did the model catch? High recall means few misses.",
      "If there were 50 spam emails and the filter caught 40, recall is 80%. Ten slipped into your inbox.",
    ],
    "⚖️ F1 score & the trade-off": [
      "Being stricter cuts false alarms but misses more; being looser does the opposite. F1 is one score that is only high when both are good.",
      "A fishing net with small holes catches every fish (recall) but also lots of seaweed (precision). F1 rewards a net that does both well.",
    ],
    "📈 For regression": [
      "When predicting numbers, ask how far off you are on average, whether a few huge misses are hiding, and how much of the ups and downs you explain.",
      "\"Our price predictor is off by £12,000 on average\" is MAE, and anyone can understand it.",
    ],
  },
  "intermediate/backpropagation": {
    "➡️ Forward pass": [
      "The input runs through each layer in turn to produce a prediction, which we compare with the right answer to get the error.",
      "Like a relay race: each runner (layer) takes the baton, does their bit, and passes it on to the finish line.",
    ],
    "⬅️ Backward pass": [
      "Starting from the error, we work backwards through the layers, sharing out how much each weight was to blame, and reusing the work as we go.",
      "After a team loses a match, the coach replays it from the final goal backwards to see who contributed to each mistake.",
    ],
    "🫥 Vanishing & exploding gradients": [
      "In very deep networks the blame signal can shrink to nothing or blow up as it passes back. Shortcuts and careful settings keep it steady.",
      "Like a whisper passed down a long line of people: by the end it's either silent or, with megaphones, a deafening roar.",
    ],
    "🤖 You rarely write it by hand": [
      "Tools like PyTorch work out all the gradients automatically. You only describe the forward pass.",
      "A calculator does long division for you, but doing a few by hand once helps you trust what it does.",
    ],
  },
  "intermediate/cnns-and-rnns": {
    "🖼️ Convolutional Neural Networks (CNNs)": [
      "A small pattern-checker slides over every part of the image looking for one shape. Because the same checker is reused everywhere, it finds that shape wherever it is.",
      "Like running a magnifying glass over a photo looking for edges, square by square, with the same eye each time.",
    ],
    "🏗️ Feature hierarchy": [
      "Early layers spot simple things like lines. Later layers combine them into shapes, parts and finally whole objects.",
      "Lines become a circle, circles become eyes, eyes and a nose become a face.",
    ],
    "🔁 Recurrent Neural Networks (RNNs)": [
      "An RNN reads a sequence one step at a time and keeps a running memory of what it has read so far.",
      "Like reading a book one word at a time and keeping a mental summary as you go.",
    ],
    "🧠 LSTMs: better memory": [
      "LSTMs add little gates that decide what to remember, what to forget and what to pass on, so they keep context much longer.",
      "Like a note-taker who decides which details are worth writing down and which can be crossed out.",
    ],
    "⏩ Why transformers took over": [
      "RNNs read word by word, which is slow and forgetful. Transformers look at every word at once and pick what matters.",
      "Reading a page through a keyhole one word at a time versus seeing the whole page at a glance.",
    ],
  },
  "intermediate/embeddings": {
    "📍 Words as coordinates": [
      "Each word gets a list of numbers, like a location on a map. Words used in similar ways end up near each other.",
      "On this map, \"tea\" and \"coffee\" live on the same street, while \"tea\" and \"tractor\" are in different towns.",
    ],
    "🧮 Maths on meaning": [
      "Directions on the map can mean something, so adding and subtracting word positions can land on related words.",
      "Start at \"Paris\", take away \"France\", add \"Italy\", and you land near \"Rome\".",
    ],
    "📏 Measuring closeness": [
      "To compare two things, we check whether their arrows point the same way. Same way means similar meaning, even with different words.",
      "Search \"cheap flights\" and find a page about \"low-cost airfares\", even though no words match.",
    ],
    "🌍 Embeddings everywhere": [
      "Anything can get a map location: sentences, pictures, songs, shoppers. Then \"find similar\" is just \"find nearby\".",
      "\"Fans also like\" on a music app finds songs whose map points sit close to the ones you play.",
    ],
  },
  "intermediate/testing-language-models": {
    "Benchmarks": [
      "A benchmark is a fixed exam with known answers, so models can be compared by one score. Once the questions leak online, a high score may just mean memory.",
      "Like a school test whose answer sheet got posted online: top marks no longer prove anyone understood.",
    ],
    "Human preference votes": [
      "People compare two hidden answers and pick the better one. Many votes add up to a ranking. People can be swayed by length and confident style.",
      "Like a blind taste test of two colas, except some tasters always pick the fancier-looking glass.",
    ],
    "AI as the judge": [
      "A strong model marks another model's answers against a checklist. It's fast and cheap, but it has its own biases, so humans spot-check.",
      "Like a teacher using an answer key to mark quickly, then double-checking a few papers by hand.",
    ],
    "Your own evals beat leaderboards": [
      "Collect real examples from your own work, with what a good answer looks like, and test every change against them.",
      "A bakery choosing an AI for customer emails should test it on 50 of its own real customer emails, not a maths leaderboard.",
    ],
  },
  "intermediate/multimodal-models": {
    "Images become patches": [
      "A picture is cut into small squares, and each square is treated like a word. Then the same model that reads sentences can read pictures.",
      "Like cutting a photo into jigsaw pieces and describing each piece in a list.",
    ],
    "Sound becomes pictures, then tokens": [
      "Audio is turned into an image showing which pitches are loud over time, then the model reads it like a picture.",
      "A birdsong becomes a picture of wavy streaks, and the model learns which streak shapes are which bird.",
    ],
    "Teaching images and words to meet": [
      "CLIP learned to place a picture and its caption close together on the same map, so words can find pictures and models can \"see\".",
      "Type \"dog on a beach\" into your photo app and it finds that picture though you never tagged it.",
    ],
    "What they're good and bad at": [
      "They describe scenes and read charts well, but still struggle to count many small things, judge exact positions and read tiny text.",
      "Ask about a screenshot's error message and it helps. Ask exactly how many sweets are in a big jar and it will guess.",
    ],
  },
  "intermediate/open-models": {
    "Open weights isn't always open source": [
      "Many \"open\" models share the finished model but not how it was built, and come with licence rules. Read the licence before you build on one.",
      "It's like getting a cake you're allowed to eat and share, but not the recipe, and with rules about selling slices.",
    ],
    "Why people want open models": [
      "Running your own model keeps data private, stops it changing overnight, and lets you tune and study it.",
      "A clinic might run an open model on its own computer so patient notes never leave the building.",
    ],
    "Fitting a model on a laptop": [
      "Storing each number in fewer bits shrinks a model enough to fit on a normal laptop, with only a small drop in quality.",
      "Like saving a photo as a smaller JPEG: much smaller file, and you can barely see the difference.",
    ],
  },
  "intermediate/decision-trees": {
    "How a tree picks its questions": [
      "A tree tries lots of yes/no questions and keeps the one that best separates the answers, then repeats that on each side.",
      "Twenty Questions: \"Is it alive?\" splits things far better than \"Is it a purple giraffe?\"",
    ],
    "Gini impurity, gently": [
      "Gini is a score for how mixed a group is. Zero means all the same answer; higher means more of a jumble. The tree picks questions that lower it.",
      "A bag of only red marbles scores 0. A bag half red and half blue scores 0.5, the messiest it gets for two colours.",
    ],
    "Deep trees overfit": [
      "Let a tree keep asking questions and it makes a rule for every single example, which fails on new ones. Capping how deep it goes helps.",
      "\"Customers named Sam who bought on a Tuesday in March\" fits one old example and predicts nothing useful.",
    ],
    "Many trees beat one": [
      "Train lots of slightly different trees and let them vote. Their separate mistakes cancel out. Boosting instead adds trees one by one, each fixing the last ones' errors.",
      "Ask 200 people to guess the number of jellybeans in a jar and the average beats almost any single guess.",
    ],
  },
  "intermediate/clustering": {
    "k-means in four steps": [
      "Pick how many groups you want, drop that many centre points, give each data point to its nearest centre, move each centre to the middle of its group, and repeat.",
      "Placing 3 ice-cream vans in a park: everyone walks to the nearest van, then each van moves to the middle of its crowd, again and again.",
    ],
    "Choosing k: the elbow idea": [
      "Try different numbers of groups. Past some point, adding more barely helps. That bend in the chart is a good guess.",
      "Going from 1 to 3 delivery depots cuts driving a lot; going from 8 to 9 hardly changes anything.",
    ],
    "Where k-means struggles": [
      "It expects round, similar-sized groups, gets confused by odd shapes, and can be thrown by measurements on very different scales. People still have to name the groups.",
      "Compare income in pounds with age in years and income wins: a £1,000 gap swamps a 30-year gap unless you rescale.",
    ],
  },
  "intermediate/tokenisation": {
    "Three ways to chop": [
      "Text can be cut into letters, whole words or word pieces. Modern models use pieces: common words stay whole and rare words split up.",
      "\"Cat\" stays one piece, while \"catastrophising\" might become \"cat\" + \"astroph\" + \"ising\".",
    ],
    "Byte-pair encoding": [
      "Start with single letters, glue together the pair that appears side by side most often, and repeat thousands of times. Common chunks become single tokens.",
      "\"t\" and \"h\" appear together so often they become \"th\", then \"th\" + \"e\" becomes \"the\".",
    ],
    "Why models fumble letter counting": [
      "Models see word chunks as ID numbers, not letters, so spelling and counting letters is surprisingly hard for them.",
      "Count the r's in \"strawberry\" when all you can see is \"straw\" and \"berry\" written as two codes like 4321 and 8765.",
    ],
  },
  "intermediate/recommender-systems": {
    "Collaborative filtering": [
      "It looks only at behaviour: people who liked the same things as you probably like what else they enjoyed.",
      "Your friend loves the same five films as you. Their sixth favourite is a pretty safe pick for you too.",
    ],
    "Content-based filtering": [
      "It looks at what the items are, like genre or ingredients, and suggests more like the ones you chose.",
      "Save three pasta recipes and the app suggests more Italian dishes.",
    ],
    "Users and items as embeddings": [
      "Every person and every item gets a map location. Recommending means finding items close to you on the map.",
      "Your point sits near \"cosy mysteries\", so the app suggests the cosy mysteries closest to you.",
    ],
    "The cold start problem": [
      "New users and new items have no history, so the system can't tell yet what fits. It asks a few questions or shows popular things first.",
      "A new music app asks you to pick three artists you like before it builds your first playlist.",
    ],
  },
};
