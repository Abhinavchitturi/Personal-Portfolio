import type { Client } from "@libsql/client";

/**
 * Starting content for the site, taken from Abhinav's résumé, GitHub and local projects.
 * Everything here is editable from /admin. Runs only when the database is empty.
 */

type P = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: string;
  role: string;
  tags: string[];
  year: string;
  date?: string;
  accent: string;
  repo?: string;
  live?: string;
  demo?: string;
  poster?: string;
  cover?: string;
  status?: string;
  progress?: number;
  gallery?: string[];
  featured?: boolean;
};

const GH = "https://github.com/Abhinavchitturi";

/** Places Abhinav has been. Country defaults to India. */
export const PLACES: { name: string; country: string; lat?: number; lng?: number; photo?: string }[] = [
  { name: "Bali", country: "Indonesia", lat: -8.34, lng: 115.09 },
  { name: "Melbourne", country: "Australia", lat: -37.8136, lng: 144.9631 },
  { name: "Sydney", country: "Australia", lat: -33.8688, lng: 151.2093 },
  { name: "Singapore", country: "Singapore", lat: 1.35, lng: 103.82 },
  { name: "Malaysia", country: "Malaysia", lat: 3.14, lng: 101.69 },
  { name: "Hyderabad", country: "India", lat: 17.39, lng: 78.49 },
  { name: "BITS Hyderabad", country: "India", lat: 17.55, lng: 78.57 },
  { name: "Delhi", country: "India", lat: 28.61, lng: 77.21 },
  { name: "Agra", country: "India", lat: 27.18, lng: 78.04 },
  { name: "Bangalore", country: "India", lat: 12.97, lng: 77.59 },
  { name: "Tamil Nadu", country: "India", lat: 13.08, lng: 80.27 },
  { name: "Neyveli", country: "India", lat: 11.6, lng: 79.48 },
  { name: "Pondicherry", country: "India", lat: 11.94, lng: 79.81 },
  { name: "Ram Setu", country: "India", lat: 9.12, lng: 79.52 },
  { name: "Rishikesh", country: "India", lat: 30.09, lng: 78.27, photo: "/images/travel/rishikesh.jpg" },
  { name: "Coorg", country: "India", lat: 12.42, lng: 75.74, photo: "/images/travel/coorg.jpg" },
  { name: "Goa", country: "India", lat: 15.3, lng: 74.12 },
  { name: "Lavasa", country: "India", lat: 18.41, lng: 73.51 },
  { name: "Lonavala", country: "India", lat: 18.75, lng: 73.41 },
  { name: "Imagica", country: "India", lat: 18.81, lng: 73.29 },
  { name: "Mahabaleshwar", country: "India", lat: 17.92, lng: 73.66 },
  { name: "Parli Vaijnath", country: "India", lat: 18.85, lng: 76.53 },
  { name: "Tirupati", country: "India", lat: 13.63, lng: 79.42 },
  { name: "Talakona", country: "India", lat: 13.81, lng: 79.21 },
  { name: "Nellore", country: "India", lat: 14.44, lng: 79.99 },
  { name: "Chintapudi", country: "India", lat: 17.07, lng: 80.99 },
  { name: "Ramanujar Temple", country: "India", lat: 12.96, lng: 79.94 },
];

/** [title, issuer, date (YYYY-MM), category, description, featured]. Dates from LinkedIn. */
export const ACHIEVEMENTS = [
  ["State Runner-up, U-14 Basketball", "Representing Rangareddy district", "", "sports", "Played for Rangareddy district at the Under-14 state championship and finished second in the state.", 1, "/images/basketball.jpg"],
  ["PayPal AI Hackathon", "PayPal", "2026-11", "hackathon", "Built ResolveIQ, an AI dispute-investigation workbench wired to PayPal's sandbox: cited case briefs, evidence requests and AI-reviewed rulings. Results are announced on 21 Dec 2026.", 1],
  ["AWS Certified Solutions Architect – Associate", "Amazon Web Services", "2026-09", "certification", "SAA-C03. Designing secure, resilient, cost-aware systems on AWS. Valid until Sep 2029.", 1],
  ["Capital One Hackathon", "Capital One", "2025-08", "hackathon", "Built AgriIntel, an AI assistant for Indian farmers with RAG and FAISS. Certificate of participation.", 1],
  ["Artificial Intelligence Fundamentals", "IBM SkillsBuild", "2025-06", "certification", "Core AI concepts, machine learning and generative AI.", 0],
  ["OCI 2025 Certified AI Foundations Associate", "Oracle", "2025-01", "certification", "AI and machine learning foundations on Oracle Cloud Infrastructure.", 0],
  ["Python Essentials 1", "Cisco Networking Academy", "2024-12", "certification", "Python fundamentals, verified by Cisco.", 0],
  ["Java Programming", "Great Learning", "2024-06", "certification", "Core Java and object-oriented programming.", 0],
  ["OCI 2023 Certified Foundations Associate", "Oracle", "2024-01", "certification", "Core Oracle Cloud Infrastructure services and architecture.", 0],
  ["Introduction to Large Language Models", "Google", "", "certification", "How LLMs work, where they fit, and prompt tuning.", 0],
] as const;

export const PROJECTS: P[] = [
  {
    slug: "resolveiq",
    title: "ResolveIQ",
    summary: "When someone says \"I paid but never got my order\", a person at PayPal has to work out who is right. ResolveIQ is the assistant I built to help them do it faster and fairer.",
    description: `When you dispute a payment, an investigator at PayPal has to decide who is telling the truth. To do that they dig through the payment, the order, the courier's tracking and messages from both sides, usually spread across several different tools. It is slow, and it is easy to miss something.

## What I built

For the PayPal AI Hackathon I built ResolveIQ, a workbench that does the digging for them. It is a prototype, not an official PayPal product.

- Everything on one screen. The payment, order, tracking and both sides' messages sit together, so nobody jumps between tools.
- New cases arrive by themselves within seconds, with a check every 10 seconds as a safety net in case one slips through.
- An AI writes a short case summary, and every claim in it links back to the exact record it came from, so the investigator can check it in one click. It also points out which evidence is missing.
- It drafts the messages asking the buyer or seller for that missing evidence.
- A second AI double-checks every human decision against the evidence before the refund goes out, catching mistakes before they reach a customer.
- Cases are shared out to whoever is least busy, anything over USD 1,000 goes to a manager, and the system learns from the decisions managers overturn.

## Why it matters

The AI never gets the final say. It does the reading and the paperwork, shows its sources, and checks the human's work, so decisions are faster but still made by a person.`,
    category: "hackathon",
    role: "Builder",
    tags: ["Python", "Gemini", "PayPal API", "AG Grid", "Webhooks"],
    year: "2026",
    date: "2026-11",
    accent: "#2f7bff",
    cover: "/images/resolveiq/cover.jpg",
    gallery: ["/images/resolveiq/1-frame70.jpg", "/images/resolveiq/2-frame34.jpg", "/images/resolveiq/3-frame46.jpg", "/images/resolveiq/4-frame58.jpg", "/images/resolveiq/5-frame94.jpg"],
    repo: `${GH}/dispute-intelligence`,
    demo: "/demos/resolveiq.mp4",
    poster: "/demos/resolveiq.jpg",
    featured: true,
  },
  {
    slug: "phonebridge",
    title: "PhoneBridge",
    summary: "Your Android phone and your Mac, working as one: calls, texts, photos and even the phone's screen, straight over your home Wi-Fi.",
    description: `iPhone owners get calls, texts and copy-paste between phone and Mac for free. Android owners with a Mac get nothing. The apps that try usually send your messages through someone else's servers. PhoneBridge connects the two directly, with no company in the middle.

## What I built

A Mac app that lives in the menu bar and an Android app that talk to each other over your Wi-Fi.

- Take calls, read and reply to texts and notifications, copy on one device and paste on the other, and send files both ways.
- See and control your phone's screen on the Mac, or open a single Android app in its own Mac window.
- Everything is locked with end-to-end encryption, and fresh keys are made for every connection, so even a recorded session can't be unlocked later.
- Pairing takes seconds: the devices find each other on the network and you type a 6-digit code.
- Your Mac locks itself when your phone walks away. An optional guard takes a photo of anyone who unlocks it and alerts your phone.

## Why it matters

It works like Apple's own Continuity, but for Android, and your messages never touch a server, not even mine.`,
    category: "personal",
    role: "Solo build",
    tags: ["Swift", "Kotlin", "X25519", "AES-256-GCM", "Bonjour", "scrcpy"],
    year: "2026",
    date: "2026-11",
    accent: "#3ddc97",
    cover: "/images/phonebridge/cover.jpg",
    gallery: ["/images/phonebridge/1-frame22.jpg", "/images/phonebridge/2-frame58.jpg", "/images/phonebridge/3-frame70.jpg", "/images/phonebridge/4-frame94.jpg"],
    repo: `${GH}/PhoneBridge`,
    demo: "/demos/phonebridge.mp4",
    poster: "/demos/phonebridge.jpg",
    featured: true,
  },
  {
    slug: "document-vault",
    title: "Document Vault",
    summary: "Ask your own documents questions in plain English, like \"When does my car insurance expire?\", and get the answer with the exact page. Nothing ever leaves your computer.",
    description: `Insurance policies, warranties and ID papers are long, boring and hard to search. When you need one answer, such as "Is water damage covered?", you end up reading 40 pages. Document Vault lets you just ask.

## What I built

- Ask a question in plain English and get a plain answer, with the page it came from so you can check it yourself.
- The AI runs entirely on your own computer. Your private documents are never uploaded anywhere, not even to an AI company.
- It searches two ways at once, by meaning and by exact words, and combines the results. In my tests it put the right passage first for all 32 test questions, where meaning-only search managed about 9 in 10.
- It reads scanned paper documents in English and Hindi, and notices expiry dates for you.
- Everything is stored encrypted and unlocked with a passkey (your fingerprint or face).
- It comes as a website and a phone app.

## Why it matters

You get the convenience of an AI assistant for your most private papers without handing them to anyone.`,
    category: "personal",
    role: "Solo build",
    tags: ["Python", "FastAPI", "Ollama", "FAISS", "BM25", "Next.js", "Flutter"],
    year: "2026",
    date: "2026-10",
    accent: "#ffb547",
    cover: "/images/document-vault/cover.jpg",
    gallery: ["/images/document-vault/1-frame22.jpg", "/images/document-vault/2-frame58.jpg", "/images/document-vault/3-frame46.jpg", "/images/document-vault/4-frame82.jpg"],
    repo: `${GH}/Document-vault`,
    demo: "/demos/document-vault.mp4",
    poster: "/demos/document-vault.jpg",
    featured: true,
  },
  {
    slug: "agriintel",
    title: "AgriIntel",
    summary: "An AI helper for Indian farmers. Ask about your crops, weather or soil in your own language and get an answer in under a second. It's live, so try it above.",
    description: `A farmer with a question about a crop disease or the right time to sow often has nobody to ask, and most help online is in English. AgriIntel is an AI assistant built for them, made for the Capital One hackathon. It's live, so you can try it above.

## What I built

- Ask any farming question and get an answer in under a second, thanks to very fast AI hardware.
- Choose from four AI helpers, from a quick free one for everyday questions to a deep thinker for tricky crop and soil problems.
- Answers come from a library of trusted crop knowledge, not just the AI's memory, and include the live weather where you are.
- It speaks 8 Indian languages. English and Hindi are free, and 6 regional languages come with Pro.
- Free and Pro limits are enforced on the server, and each farmer's data is kept private from everyone else.
- It runs as a real, tested product: a website plus a separate backend service.

## Why it matters

It puts an expert adviser in a farmer's pocket, in their own language, at the moment they need one.`,
    gallery: ["/images/agriintel/1-live-demo.jpg", "/images/agriintel/2-pricing.jpg", "/images/agriintel/3-sign-in.jpg", "/images/agriintel/4-phone.jpg"],
    category: "hackathon",
    role: "Builder",
    tags: ["Next.js", "TypeScript", "FastAPI", "Groq", "FAISS", "Supabase", "Docker"],
    year: "2025 – 26",
    date: "2026-07",
    accent: "#7bd148",
    repo: `${GH}/agriintel`,
    live: "https://agriintel-phi.vercel.app",
    demo: "https://agriintel-phi.vercel.app",
    poster: "/images/agriintel-cover.jpg",
    cover: "/images/agriintel-cover.jpg",
    featured: true,
  },
  {
    slug: "chalk",
    title: "Chalk",
    summary: "A budget app that answers one question the moment you open it: how much can I still spend this month?",
    description: `Most budget apps show you charts of what you have already spent. Chalk answers the question you actually have: how much can I still spend, today and this month?

## What I built

A native Mac app and a native Android app that share one private database.

- Open it and you instantly see what's left, how much you can spend per day, and your spending over the last 30 days.
- Add an expense on your phone and it appears on your Mac within seconds. It keeps working offline and catches up later.
- One place for budgets by category, savings goals, bills, loan payments (EMIs), credit cards, fuel, trips and special occasions.
- Home-screen widgets on Android and Mac let you log an expense, split a bill or add fuel with one tap.
- It locks with your fingerprint on the Mac, reminds you before bills are due, and sums up each month for you.

## Why it matters

It makes good money habits effortless: one number to check, and logging takes a single tap.`,
    category: "personal",
    role: "Solo build",
    tags: ["Swift", "WidgetKit", "Android", "Firebase", "Firestore", "JavaScript"],
    year: "2026",
    date: "2026-10",
    accent: "#3b6cff",
    cover: "/images/chalk/cover.jpg",
    gallery: ["/images/chalk/phone-home.jpg", "/images/chalk/phone-activity.jpg", "/images/chalk/phone-budget.jpg", "/images/chalk/phone-plan.jpg", "/images/chalk/phone-insights.jpg", "/images/chalk/desk-home.jpg", "/images/chalk/desk-insights.jpg"],
    featured: true,
  },
  {
    slug: "atlas",
    title: "Atlas",
    summary: "A voice assistant for the Mac that you talk to like a person. Say \"Hey Atlas\" and it answers out loud. Still being built.",
    description: `Siri can set a timer, but it rarely feels like talking to someone who knows you. Atlas is my attempt at a real voice assistant for the Mac: one that listens, speaks back and remembers you. It is still being built.

## What I built so far

- Say "Hey Atlas", or press a shortcut you choose, and a small glass panel slides out under the Mac's notch and answers you out loud.
- Your speech is turned into text on your own Mac, so your voice isn't sent off to a company to be transcribed.
- It costs nothing to run. There are no paid AI subscriptions behind it.
- It comes as a normal Mac app you can just open, with everything it needs inside.
- It remembers your name, checks it heard it correctly, and picks a tone that fits the moment.

## What's next

Android and Windows versions, so the same assistant follows you across devices.`,
    category: "personal",
    role: "Solo build",
    tags: ["Python", "Whisper", "macOS", "Voice"],
    year: "2026",
    date: "2026-11",
    accent: "#34d399",
    cover: "/images/atlas-cover.jpg",
    status: "in-progress",
    progress: 55,
    featured: true,
  },
  {
    slug: "stylist",
    title: "Stylist",
    summary: "A personal stylist in your pocket. Photograph your clothes once, and the app tells you what to wear for any day, event or weather.",
    description: `Most of us stand in front of a full wardrobe and feel we have nothing to wear. Stylist fixes that. You photograph your clothes once, and the app becomes a stylist that knows everything you own.

## What I built

An Android app that keeps your wardrobe on your phone, with Google Drive only as a backup.

- Snap a photo of any piece of clothing and it cuts out the background, so it looks like a shop photo, then labels it (type, colour, style) in about 2 seconds.
- It stops you buying the same thing twice by showing a new item next to the similar one you already own.
- Ask for an outfit for any occasion, like "client presentation" or "friend's sangeet", and it picks clothes that suit the event, the weather and the season, avoids clashing colours and skips anything in the laundry. It even follows style rules like "no double denim".
- Every morning it has today's outfit ready, based on the time, your calendar and the weather.
- The whole app is a tiny 3.4 MB download, and it keeps working when the AI service is busy.

## Why it matters

It is a stylist that knows your actual wardrobe, not a shop trying to sell you new clothes.`,
    category: "personal",
    role: "Solo build",
    tags: ["Kotlin", "Jetpack Compose", "Room", "Gemini"],
    year: "2026",
    date: "2026-11",
    accent: "#ff6b9d",
    cover: "/images/stylist/cover.jpg",
    gallery: ["/images/stylist/1-home.jpg", "/images/stylist/2-closet.jpg", "/images/stylist/3-review.jpg", "/images/stylist/4-item.jpg", "/images/stylist/5-mylook.jpg", "/images/stylist/6-search.jpg"],
  },
  {
    slug: "digiverify",
    title: "DigiVerify",
    summary: "Prove your degree is real in seconds, without anyone emailing your university. Certificates live on a blockchain where they can't be faked. A college project under a professor.",
    description: `When you apply for a job, the company often has to email your university to check your degree is real, which can take weeks, and fake certificates still slip through. DigiVerify makes checking instant and forgery-proof. It's a college project I built with Anikarudy, under a professor.

## What we built

- Teachers issue certificates, students own them and choose who to share them with, and employers can request and check them in seconds.
- Each certificate's unique fingerprint is recorded on a public blockchain, which nobody can secretly edit. The document itself is never put there, so it stays private.
- The documents are stored on a shared, decentralised network instead of one university server, so no single server holds them and any change would show.
- Everyone signs in with a crypto wallet instead of a password, and every certificate has a full history of who issued, shared and checked it.

## Why it matters

Students stay in control of their own records, and employers get certainty in seconds instead of weeks.`,
    category: "college",
    role: "Under a professor",
    tags: ["React", "Solidity", "Ethereum", "IPFS", "MetaMask"],
    year: "2025",
    date: "2025-12",
    accent: "#6366f1",
    cover: "/images/digiverify/cover.jpg",
    gallery: ["/images/digiverify/1-digi-home.jpg", "/images/digiverify/2-digi-login.jpg", "/images/digiverify/3-digi-signup.jpg", "/images/digiverify/4-digi-about.jpg"],
    repo: "https://github.com/Anikarudy/DigiVerify_deploy",
  },
  {
    slug: "blrms",
    title: "BLRMS",
    summary: "A land registry where every change of ownership is recorded permanently, so property records can't be forged or quietly altered. Built during my internship at QuinfoSys.",
    description: `Land records are a common target for fraud: forged papers, edited ownership histories and disputes that drag on for years. BLRMS keeps a land registry on a blockchain, where once a sale is recorded nobody can secretly change it. I built it during my internship at QuinfoSys.

## What I built

- Every sale of land between registered owners is recorded on a blockchain, so the full ownership history can't be altered.
- Buyers and sellers sign each sale with their own digital wallet, like signing a deed, but impossible to forge.
- Land records, ownership documents and the full history are kept in a fast, searchable database.
- Government and private land are kept separate, and buyers can browse land by type and save the plots they like.

## Why it matters

Anyone can trust who owns a piece of land, and why, without depending on a single office's paperwork.`,
    category: "work",
    role: "Software Engineer Intern",
    tags: ["Solidity", "Ethereum", "React", "MetaMask", "MongoDB"],
    year: "2024",
    date: "2024-07",
    accent: "#9b7bff",
    cover: "/images/blrms/cover.jpg",
    gallery: ["/images/blrms/1-blrms-root.jpg", "/images/blrms/2-blrms-home.jpg", "/images/blrms/3-blrms-login.jpg", "/images/blrms/4-blrms-landclass.jpg", "/images/blrms/5-blrms-about.jpg"],
    repo: `${GH}/BLRMS`,
  },
  {
    slug: "secpay",
    title: "SECPAY",
    summary: "A safe way to pay at electric-car charging stations: scan a QR code, charge, pay, and nobody can fake the code or the receipt. Built in a team of 5.",
    description: `Paying at an electric-vehicle charging station is often clunky, and a QR code is easy to fake: stick a different code on the charger and the money goes to a scammer. SECPAY is a payment system for charging stations that can't be fooled like that. We built it as a team of 5.

## What we built

- Drivers top up a wallet, scan the station's QR code and pay for each charging session.
- Every QR code is protected with lightweight encryption designed for small devices, so a fake one is rejected.
- Each payment is recorded twice: in a normal database and in a blockchain-style chain where every entry seals the one before it. Nobody can quietly change a receipt afterwards.
- Refunds and complaints link straight back to the original payment and the station it happened at.
- Station owners get their own portal to set their prices and see every session.
- A separate demo shows how a future quantum computer could break RSA, the encryption much of the internet relies on today.

## Why it matters

As more people drive electric, paying to charge has to be as safe as paying at a shop. This shows how to make it so.`,
    category: "college",
    role: "Team of 5",
    tags: ["React", "FastAPI", "ASCON", "Blockchain", "Quantum"],
    year: "2026",
    date: "2026-07",
    accent: "#00d4a6",
    cover: "/images/secpay/cover.jpg",
    gallery: ["/images/secpay/1-landing.jpg", "/images/secpay/2-u-dash.jpg", "/images/secpay/3-u-txns.jpg", "/images/secpay/4-u-recharge.jpg", "/images/secpay/5-f-qr.jpg", "/images/secpay/6-f-dash.jpg", "/images/secpay/7-f-txns.jpg"],
    repo: `${GH}/SECPAY-Secure-EV-Charging-Payment-Authority`,
  },
  {
    slug: "fog-iot-anomaly-detection",
    title: "Fog IoT Anomaly Detection",
    summary: "Smart devices like cameras and sensors can be hijacked. This catches the suspicious ones close to home, before their data reaches the cloud. A college project under a professor.",
    description: `Smart devices such as cameras, sensors and meters send data all day, and a hacked one can quietly leak data or attack others. Most checking happens far away in the cloud, after the damage is done. This project catches it early, at a "fog" computer that sits between the devices and the cloud. It was a college project under a professor.

## What I built

- It learns what normal device traffic looks like: how often messages are sent and how big they are. It never needs to read the private content.
- Each new message gets a score for how unusual it is, using a method that is good at spotting the odd one out, and anything far from normal is flagged.
- The fog computer can then log, inspect, block or raise an alert, instead of passing suspicious data along.
- An interactive demo animates data moving from device to fog computer to cloud, so you can watch a bad message get caught.

## Why it matters

Stopping trouble close to the devices is faster and cheaper than cleaning up in the cloud afterwards.`,
    category: "college",
    role: "Under a professor",
    tags: ["Python", "Scikit-Learn", "Isolation Forest", "IoT"],
    year: "2026",
    date: "2026-04",
    accent: "#38bdf8",
    cover: "/images/fog-iot/cover.jpg",
    gallery: ["/images/fog-iot/1-fog-run2.jpg", "/images/fog-iot/2-fog-run.jpg", "/images/fog-iot/3-fog-demo.jpg"],
    repo: `${GH}/fog-iot-anomaly-detection`,
  },
  {
    slug: "customer-segmentation",
    title: "Adaptive Customer Segmentation",
    summary: "Give it a list of customers and it finds the natural groups by itself. Nobody has to tell it how many groups to look for.",
    description: `Picture 200 shoppers standing in a big hall, placed by how much they earn and how much they spend. You would spot the crowds in seconds: big spenders huddled in one corner, careful savers in another, a few loners scattered in between. This project teaches a computer to see those crowds the same way, with no hints from a person.

## Why that is hard

The usual tools need a person to do part of the thinking. The most popular one, K-Means, has to be told up front how many groups exist, which is exactly what you were trying to find out. Another, DBSCAN, makes you guess how close people must stand to count as a crowd, and one wrong guess either merges everyone into one blob or calls everyone a loner.

## What I built

- It finds the centre of each crowd on its own. For every customer it measures how busy their neighbourhood is, widening its view step by step until it stops finding more people. The busiest spots that sit far from other busy spots become group centres, and everyone else joins the group of their nearest busier neighbour.
- It tunes itself. Instead of me guessing the settings, it tries many combinations and keeps the one whose groups are the tightest and the most clearly separated, scored with a standard quality measure (the silhouette score).
- It sets the odd ones out aside, then looks again. Unusual customers are removed first so they cannot blur the picture, then it re-examines everyone else more closely and catches smaller groups that a single pass would miss.
- It keeps the answer usable. Groups that are too tiny are folded away, and if there are too many groups the closest ones are merged, so a marketing team ends up with a handful of segments it can actually act on.

## What you are looking at

In the chart, every dot is one customer and each colour is a group the program found by itself, such as high earners who spend a lot, or high earners who barely spend. A shop can then talk to each group differently: offers for one, premium launches for another. It is not tied to shops either. Give it any spreadsheet with two number columns and it does the same job.`,
    category: "personal",
    role: "Builder",
    tags: ["Python", "Unsupervised ML", "Clustering"],
    year: "2026",
    date: "2026-07",
    accent: "#f472b6",
    cover: "/images/segmentation/cover.jpg",
    gallery: ["/images/segmentation/1-segmentation.jpg"],
    repo: `${GH}/Adaptive-Density-Based-Customer-Segmentation-Pipeline`,
  },
  {
    slug: "parson-puzzle",
    title: "ParsonPuzzle",
    summary: "Learn to code by solving puzzles: the right lines of a program, shuffled, for you to put back in order. A college project under a professor.",
    description: `A blank screen is the scariest part of learning to code. Parson Puzzle removes it. You get all the right lines of a working program, just shuffled, and your job is to put them back in the right order, like a jigsaw. It's a college project I built with vaishnavi-894, under a professor.

## What it does

- Gives learners the lines of a program in the wrong order to rebuild into working code.
- Lets them practise the logic of programming, what has to happen first and what comes next, without getting stuck on typing and spelling.
- Makes coding feel like a puzzle to solve instead of a test to fail.`,
    category: "college",
    role: "Under a professor",
    tags: ["Education", "Web"],
    year: "2026",
    date: "2026-04",
    accent: "#f59e0b",
    repo: "https://github.com/vaishnavi-894/ParsonPuzzle",
  },
  {
    slug: "hotel-management-db",
    title: "Hotel Management Database",
    summary: "A hotel's booking and billing system where the rules, like \"never book the same room twice\", are enforced by the database itself. Built for a databases course.",
    description: `In a hotel, some rules must never be broken: a room can't be booked twice for the same night, and a bill has to add up. Many systems trust the app to remember those rules. In ours, the database enforces them itself, so no bug in the app can break them. We built it for a databases course.

## What we built

- A database for customers, rooms, hotel branches, staff and bills.
- Rules such as room availability and billing are built into the database, so it refuses anything that would break them.
- Separate screens for guests and for managers, covering check-ins, staff bonuses and bills.`,
    category: "college",
    role: "Team",
    tags: ["PostgreSQL", "Supabase", "SQL triggers"],
    year: "2025",
    date: "2025-05",
    accent: "#fb923c",
    cover: "/images/hotel-management-db/cover.jpg",
    gallery: ["/images/hotel-management-db/1-hotel-main.jpg", "/images/hotel-management-db/2-hotel-main1.jpg"],
    repo: `${GH}/Hotel-Management-Database`,
  },
  {
    slug: "bits-e-shop",
    title: "Bits E-Shop",
    summary: "An online marketplace just for BITS students, where you can sell your old books and gadgets to the highest bidder. Built for the object-oriented programming course.",
    description: `Every semester, students at BITS want to sell old books, gadgets and clothes, and others want to buy them cheaply. Bits E-Shop is a marketplace just for them. We built it for the object-oriented programming course.

## What we built

- Only BITS students can join, by signing in with their college email.
- Anyone can list something to sell, and buyers bid on it live, like a small auction.
- A "My Bids" page keeps track of everything you've bid on.
- Listings are sorted into categories such as electronics, books, fashion, sports and stationery.`,
    category: "college",
    role: "Team",
    tags: ["OOP", "Web"],
    year: "2023",
    date: "2023-12",
    accent: "#c084fc",
    cover: "/images/bits-e-shop/cover.jpg",
    gallery: ["/images/bits-e-shop/1-bits-page1.jpg", "/images/bits-e-shop/2-bits-login.jpg", "/images/bits-e-shop/3-bits-main.jpg", "/images/bits-e-shop/4-bits-product.jpg"],
    repo: `${GH}/Bits-E-Shop`,
  },
];

export async function seedDatabase(c: Client) {
  const socials = [
    { label: "GitHub", url: GH },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/abhinavchitturi/" },
    { label: "Instagram", url: "https://www.instagram.com/myacstudio" },
  ];
  const skills = [
    { group: "Languages", items: ["Go", "Java", "Python", "C/C++", "JavaScript", "TypeScript", "SQL"] },
    { group: "Backend", items: ["Spring Boot", "FastAPI", "REST APIs", "Microservices", "Node.js", "Next.js", "React"] },
    { group: "AI / ML", items: ["LLM integration", "RAG", "Groq", "OpenAI API", "Ollama", "FAISS", "Sentence-Transformers", "Scikit-Learn"] },
    { group: "Cloud & Data", items: ["AWS", "Docker", "Vercel", "Railway", "PostgreSQL", "MongoDB", "Supabase", "OpenTelemetry", "Grafana"] },
  ];
  const interests = [
    { name: "Basketball", note: "Played U-14 state level for Rangareddy district. We finished second.", photo: "/images/basketball.jpg" },
    { name: "Chess", note: "Where I practise thinking a few moves ahead." },
    { name: "Football", note: "Any pitch, any time." },
    { name: "Cricket", note: "Grew up on it. Still can't say no to a match." },
    { name: "Dance", note: "If the music's on, I'm in." },
    { name: "Photography", note: "I shoot the places I travel to. More on my Instagram.", url: "https://www.instagram.com/myacstudio" },
    { name: "Video editing", note: "Cutting trips and moments into short films." },
  ];
  const places = PLACES;

  await c.execute({
    sql: `INSERT INTO profile (id, name, role, tagline, bio, location, email, resume_url, avatar_url, hero_image_url, available, status_text, socials, skills, interests, places)
          VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?, ?, ?)`,
    args: [
      "Abhinav Chitturi",
      "Software Engineer · AI & Backend",
      "I build backend systems and AI products that hold up in the real world. CS at BITS Pilani, Hyderabad.",
      `CS grad from BITS Pilani, Hyderabad. I build backend systems and AI products, and off the keyboard you'll find me on a basketball court, at a chessboard or on the dance floor.`,
      "Hyderabad, India",
      "abhinavchitturi1@gmail.com",
      "/resume.pdf",
      "/images/abhinav-graduation.jpg",
      "/images/abhinav-suit.jpg",
      "Placed at Hitachi Digital",
      JSON.stringify(socials),
      JSON.stringify(skills),
      JSON.stringify(interests),
      JSON.stringify(places),
    ],
  });

  for (const [i, p] of PROJECTS.entries()) {
    await c.execute({
      sql: `INSERT INTO projects (slug, title, summary, description, category, role, tags, repo_url, live_url, demo_url, demo_poster, cover_url, status, progress, gallery, year, date, accent, featured, sort_order)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        p.slug, p.title, p.summary, p.description, p.category, p.role, JSON.stringify(p.tags), p.repo ?? "", p.live ?? "",
        p.demo ?? "", p.poster ?? "", p.cover ?? "", p.status ?? "", p.progress ?? 0, JSON.stringify(p.gallery ?? []), p.year, p.date ?? "", p.accent, p.featured ? 1 : 0, i + 1,
      ],
    });
  }

  const achievements = ACHIEVEMENTS;
  for (const [i, a] of achievements.entries()) {
    await c.execute({
      sql: `INSERT INTO achievements (title, issuer, date, category, description, featured, sort_order, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [a[0], a[1], a[2], a[3], a[4], a[5], i, String((a as readonly unknown[])[6] ?? "")],
    });
  }

  const experience = [
    ["work", "Beetexting Pvt Ltd.", "AI / Backend Engineer Intern", "Hyderabad, India", "2025-07", "2025-12",
      "- Cut carrier (TCR) registration from up to 2 days of manual work to about 20 seconds with a Go and Python agent that reads a business's website, privacy policy and terms for itself\n- Built the AI Compliance engine that checks every outbound message against the full conversation and each organisation's rules, replacing a manual review that gated every send\n- Shipped an LLM agent that sets up broadcasts, automations, tags and templates from plain-English instructions, so the ops team stopped configuring dashboards by hand\n- Traced 20 to 30 APIs with OpenTelemetry into Grafana, Prometheus and Tempo, which surfaced slow endpoints and database hotspots nobody could see before\n- Rebuilt 15 to 20 Python REST endpoints in Java Spring Boot as my capstone, with a clean controller, service and repository split\n\nStack: Go, Java, Spring Boot, Python, MongoDB, Docker, OpenTelemetry", 1, "", "", ""],
    ["work", "QuinfoSys", "Software Engineer Intern", "Hyderabad, India", "2024-05", "2024-07",
      "- Built BLRMS, a land registry on Ethereum where every property transfer is verifiable, tamper-proof and auditable\n- Wrote the Solidity smart contracts that record each change of ownership between registered owners\n- Built the React frontend with MetaMask sign-in and on-chain transaction signing, backed by an indexed MongoDB store for land records, documents and full transfer history\n\nStack: Solidity, Ethereum, React, MetaMask, MongoDB", 2, "", "", ""],
    ["education", "BITS Pilani, Hyderabad Campus", "B.E. Computer Science", "Hyderabad, India", "2022-10", "2026-07",
      "- Core coursework: data structures and algorithms, operating systems, DBMS, computer networks and OOP\n- Research-style projects under professors: DigiVerify (blockchain credentials), ParsonPuzzle and fog-layer IoT anomaly detection\n- Hackathons: Capital One (AgriIntel) and the PayPal AI Hackathon (ResolveIQ)", 3,
      "/images/bits-hyderabad.jpg", "/images/bits-logo.svg", "Photo: Muralikrishna m, CC BY-SA 4.0, via Wikimedia Commons"],
  ] as const;
  for (const e of experience) {
    await c.execute({
      sql: `INSERT INTO experience (kind, org, title, location, start, "end", description, sort_order, image_url, logo_url, image_credit) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [...e],
    });
  }
}
