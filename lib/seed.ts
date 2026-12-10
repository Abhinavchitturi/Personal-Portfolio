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
  { name: "Australia", country: "Australia", lat: -33.87, lng: 151.21 },
  { name: "Singapore", country: "Singapore", lat: 1.35, lng: 103.82 },
  { name: "Malaysia", country: "Malaysia", lat: 3.14, lng: 101.69 },
  { name: "Hyderabad", country: "India", lat: 17.39, lng: 78.49 },
  { name: "BITS Hyderabad", country: "India", lat: 17.55, lng: 78.57 },
  { name: "Delhi", country: "India", lat: 28.61, lng: 77.21 },
  { name: "Bangalore", country: "India", lat: 12.97, lng: 77.59 },
  { name: "Tamil Nadu", country: "India", lat: 13.08, lng: 80.27 },
  { name: "Neyveli", country: "India", lat: 11.6, lng: 79.48 },
  { name: "Pondicherry", country: "India", lat: 11.94, lng: 79.81 },
  { name: "Ram Setu", country: "India", lat: 9.12, lng: 79.52 },
  { name: "Rishikesh", country: "India", lat: 30.09, lng: 78.27, photo: "/images/travel/rishikesh.jpg" },
  { name: "Coorg", country: "India", lat: 12.42, lng: 75.74, photo: "/images/travel/coorg.jpg" },
  { name: "Goa", country: "India", lat: 15.3, lng: 74.12 },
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
    summary: "An AI investigation workbench for PayPal's dispute team. Every finding is cited, and a second AI checks every decision.",
    description: `Built for the PayPal AI Hackathon: an AI workbench for PayPal's dispute investigators. It's a prototype, not an official PayPal product.

- Puts the payment, order, carrier tracking and both sides' messages on one screen, so investigators stop jumping between tools
- Pulls live PayPal disputes in within seconds through webhooks, with a poll every 10 seconds as a safety net
- Writes a Gemini case brief where every finding links back to its source record, and flags the evidence that's missing
- Drafts evidence requests to the buyer and seller straight from the case records
- Has a second AI review every human ruling against the evidence before it goes back to PayPal and the refund lands
- Routes each case to the least-loaded investigator, escalates anything over USD 1,000 to a manager, and learns from managers' overturns`,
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
    summary: "Phone Link for Mac and Android. Calls, SMS, notifications, clipboard, files and screen mirroring over Wi-Fi, end-to-end encrypted, no servers.",
    description: `Phone Link for Mac and Android, with no server in the middle.

- Syncs calls, SMS, notifications with inline reply, clipboard and files between a Swift menu-bar app and a Kotlin Android app over Wi-Fi
- Streams the phone screen in H.264 and mirrors individual Android apps onto the Mac
- Encrypts every connection end to end with X25519 and AES-256-GCM, using fresh keys each time for forward secrecy
- Pairs in seconds with Bonjour discovery and a 6-digit code
- Locks the Mac when your phone walks away (Bluetooth LE proximity), and an opt-in intruder guard photographs anyone who unlocks it and alerts your phone`,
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
    summary: "Ask questions about your insurance, warranty and ID papers in plain English. Local RAG with cited pages. Nothing leaves your machine.",
    description: `Ask questions about your insurance, warranty and ID papers, and nothing ever leaves your machine.

- Answers in plain English with page-level citations, running fully local on Ollama and Arctic Embed
- Hits Recall@1 of 1.00 (vs 0.91 for vector-only search) on a 32-query test set by fusing FAISS and BM25 with Reciprocal Rank Fusion
- Reads scanned documents with Tesseract OCR in English and Hindi, and pulls out expiry dates automatically
- Encrypts everything at rest with AES-256-GCM, behind passkey sign-in
- Comes as a Next.js web app and a Flutter mobile app`,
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
    summary: "A live AI assistant for Indian farmers: 4 model tiers on Groq, live weather, RAG answers and 8 Indian languages.",
    description: `An AI assistant for Indian farmers, built for the Capital One hackathon. It's live, so try it above.

- Answers farming questions in under a second on Groq LPU inference, across 4 model tiers
- Diagnoses a sick crop from a photo on the top multimodal tier
- Grounds answers in a crop knowledge base (RAG) and weaves in live local weather
- Speaks 8 Indian languages: English and Hindi free, 6 regional languages on Pro
- Enforces free and Pro quotas server-side, with each user's data isolated by Supabase row-level security
- Runs as Next.js on Vercel and a Dockerised FastAPI on Railway, tested with Jest and pytest`,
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
    summary: "A budget tracker for Mac and Android with one private, synced database. Know what's left to spend at a glance, even from a widget.",
    description: `A budget tracker that answers one question fast: how much can I still spend this month?

- Shows what's left, a per-day allowance and a 30-day spend chart the moment it opens
- Syncs a native Mac app and a native Android app through one private Firebase database within seconds, and keeps working offline
- Covers category budgets, savings goals, bills, EMIs, credit cards, fuel, trips and occasions in one place
- Adds home-screen widgets on Android and macOS with one-tap Expense, Split and Fuel buttons
- Locks with Touch ID on the Mac, reminds you before bills are due, and wraps up each month with insights`,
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
    summary: "A personal voice agent for the Mac. Say \"Hey Atlas\" and it answers aloud from a glass panel under the notch.",
    description: `A voice agent for the Mac, not a chatbot. Still being built.

- Answers out loud from a glass panel under the notch when you say "Hey Atlas" or press your own shortcut
- Runs as one Python package on the standard library, with no paid APIs
- Ships as a self-contained Atlas.app with Whisper built from source for on-device speech recognition
- Remembers your name, checks it heard it right, and picks "sir" or "boss" to fit the moment
- Comes to Android and Windows next`,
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
    summary: "A personal AI wardrobe for Android. Snap your clothes, get outfits for any occasion, weather and calendar.",
    description: `A local-first AI wardrobe for Android: your phone is the database, and Google Drive is only a backup.

- Turns a photo into a clean closet item: cuts out the background (and the white halo product shots leave), then Gemini tags it in about 2 seconds
- Catches repeats by showing a new item side by side with the one you already own
- Builds outfits for any occasion ("client presentation", "friend's sangeet") filtered by formality, weather, season, colour clashes and laundry, with rules like "no double denim"
- Picks today's look on the phone from the time, your calendar and the weather, so it appears instantly
- Ships as a 3.4 MB APK, with a fallback model for when Gemini is busy`,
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
    summary: "Decentralised credential verification: faculty issue, students own and share, employers verify on Ethereum.",
    description: `Verifies degrees and certificates on the blockchain, so nobody has to email a registrar. A college project with Anikarudy, under a professor.

- Lets faculty issue credentials, students own them and choose what to share, and employers request and verify them
- Stores only credential hashes, wallet addresses and timestamps on Ethereum, never the documents themselves
- Keeps documents on IPFS so they stay decentralised and tamper-evident
- Signs everyone in with MetaMask and keeps a full audit trail for every credential`,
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
    summary: "A blockchain land registry on Ethereum. Every property transfer is verifiable, tamper-resistant and auditable.",
    description: `A land registry on Ethereum, built during my QuinfoSys internship.

- Records every property transfer between registered owners in Solidity smart contracts, so the history can't be altered
- Lets buyers and sellers sign in with MetaMask and sign each transaction on-chain
- Keeps land records, ownership documents and full transfer history in an indexed MongoDB store
- Separates government and private land, with a classification view and wishlist for buyers`,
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
    summary: "A secure EV-charging payment platform with ASCON-protected QR codes, a blockchain ledger, and a Shor's-algorithm attack demo.",
    description: `A secure EV-charging payment platform, built in a team of 5.

- Lets drivers top up a wallet, scan a station's QR code and pay per charging session
- Protects every QR payload with ASCON lightweight encryption so it can't be forged
- Writes each payment to SQL and to a hash-chained blockchain ledger for tamper-proof receipts
- Links refunds and complaints back to the original transaction and the station that owns it
- Gives station owners their own portal to set rates per kWh and track every session
- Shows how Shor's algorithm breaks RSA in a separate quantum demo`,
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
    summary: "Isolation Forest at the fog layer that flags suspicious IoT transmissions before they reach the cloud.",
    description: `Catches suspicious IoT traffic at the fog layer, before it reaches the cloud. A college project under a professor.

- Learns what normal device traffic looks like from metadata: time between messages, number of chunks, total and average chunk size
- Scores each new transmission with an Isolation Forest and flags anything far from normal
- Lets the fog node log, inspect, block or alert on suspicious traffic instead of forwarding it
- Includes an interactive demo that animates chunks flowing from device to fog node to cloud`,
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
    summary: "A Parsons-puzzle tool for learning to code: put scrambled lines of a program back in the right order.",
    description: `A tool for learning to code with Parsons puzzles. A college project with vaishnavi-894, under a professor.

- Gives learners the right lines of a program in the wrong order, and they rebuild the working code
- Takes the blank-page fear out of programming and focuses practice on logic and structure`,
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
    summary: "A hotel database on Supabase Postgres with the business rules written as triggers.",
    description: `A hotel management system for a DBMS course, with the business rules enforced by the database itself.

- Models customers, rooms, branches, employees and bills in Supabase Postgres
- Enforces rules like room availability and billing with constraints and triggers instead of app code
- Comes with separate customer and manager screens for check-ins, staff bonuses and bills`,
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
    summary: "An e-commerce site built for the object-oriented programming course.",
    description: `A bidding marketplace for BITS students, built for the OOP course.

- Lets students sign in with their BITS mail and list things to sell
- Runs live bids on each product, with a My Bids page to track yours
- Sorts listings into categories like electronics, books, fashion, sports and stationery`,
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
          VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?, ?)`,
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
      "Open to SDE & AI engineering roles",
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
