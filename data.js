// Editorial Art Generator (zero external image dependencies, crisp SVG illustrations)
window.createEditorialArt = function createEditorialArt(palette, motif, title) {
  const [c1, c2, c3] = palette;
  const safeTitle = (title || "").replace(/[<>&"]/g, "");
  const motifs = {
    grid: `
      <g opacity="0.24" stroke="${c3}" stroke-width="1.2">
        <line x1="0" y1="60" x2="640" y2="60"/><line x1="0" y1="120" x2="640" y2="120"/>
        <line x1="0" y1="180" x2="640" y2="180"/><line x1="0" y1="240" x2="640" y2="240"/>
        <line x1="0" y1="300" x2="640" y2="300"/>
        <line x1="120" y1="0" x2="120" y2="360"/><line x1="240" y1="0" x2="240" y2="360"/>
        <line x1="360" y1="0" x2="360" y2="360"/><line x1="480" y1="0" x2="480" y2="360"/>
      </g>
      <path d="M40 280 L160 220 L260 245 L390 135 L500 165 L600 80" fill="none" stroke="${c3}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="390" cy="135" r="8" fill="#ffffff"/>
      <circle cx="600" cy="80" r="10" fill="${c3}"/>
    `,
    globe: `
      <circle cx="320" cy="180" r="120" fill="none" stroke="${c3}" stroke-width="2.5" opacity="0.7"/>
      <ellipse cx="320" cy="180" rx="58" ry="120" fill="none" stroke="${c3}" stroke-width="2" opacity="0.55"/>
      <line x1="200" y1="180" x2="440" y2="180" stroke="${c3}" stroke-width="2" opacity="0.55"/>
      <path d="M218 125 Q320 155 422 125" fill="none" stroke="${c3}" stroke-width="2" opacity="0.5"/>
      <path d="M218 235 Q320 205 422 235" fill="none" stroke="${c3}" stroke-width="2" opacity="0.5"/>
      <circle cx="378" cy="140" r="7" fill="#ffffff"/>
      <circle cx="268" cy="212" r="6" fill="${c3}"/>
    `,
    city: `
      <g fill="${c3}" opacity="0.32">
        <rect x="60" y="160" width="54" height="200"/><rect x="128" y="110" width="66" height="250"/>
        <rect x="208" y="185" width="48" height="175"/><rect x="272" y="75" width="84" height="285"/>
        <rect x="372" y="135" width="64" height="225"/><rect x="452" y="95" width="76" height="265"/>
        <rect x="542" y="170" width="52" height="190"/>
      </g>
      <circle cx="515" cy="70" r="32" fill="${c3}" opacity="0.75"/>
    `,
    orbit: `
      <circle cx="320" cy="180" r="42" fill="${c3}" opacity="0.9"/>
      <ellipse cx="320" cy="180" rx="185" ry="62" transform="rotate(-18 320 180)" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.65"/>
      <ellipse cx="320" cy="180" rx="150" ry="48" transform="rotate(24 320 180)" fill="none" stroke="${c3}" stroke-width="2" opacity="0.75"/>
      <circle cx="482" cy="134" r="9" fill="#ffffff"/>
    `,
    wave: `
      <path d="M0 240 Q160 150 320 220 T640 190 L640 360 L0 360 Z" fill="${c3}" opacity="0.35"/>
      <path d="M0 270 Q180 200 340 265 T640 230 L640 360 L0 360 Z" fill="${c3}" opacity="0.55"/>
      <circle cx="150" cy="110" r="38" fill="#ffffff" opacity="0.2"/>
    `,
    stadium: `
      <ellipse cx="320" cy="215" rx="220" ry="95" fill="none" stroke="${c3}" stroke-width="4" opacity="0.7"/>
      <ellipse cx="320" cy="215" rx="155" ry="62" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.55"/>
      <line x1="320" y1="120" x2="320" y2="310" stroke="#ffffff" stroke-width="2" opacity="0.4"/>
      <circle cx="320" cy="215" r="24" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.55"/>
    `
  };

  const uid = "g" + Math.random().toString(36).slice(2, 8);
  return `
    <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${safeTitle}">
      <defs>
        <linearGradient id="${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${c1}" />
          <stop offset="100%" stop-color="${c2}" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#${uid})" />
      ${motifs[motif] || motifs.grid}
    </svg>
  `;
};

window.INITIAL_ARTICLES = [
  {
    id: "art-1",
    category: "India",
    title: "Solar-Powered Dedicated Freight & Port Rail Corridor Clears Final Cabinet Nod Across Six States",
    deck: "High-capacity electrified tracks connecting western industrial hubs in Gujarat and Maharashtra to eastern ports will cut logistics transit times by 38%.",
    author: "Aarav Deshmukh",
    role: "National Infrastructure Editor",
    publishedAt: "16 mins ago",
    readTime: "6 min read",
    isBreaking: true,
    isHero: true,
    views: 64200,
    palette: ["#0f172a", "#1e3a5f", "#f97316"],
    motif: "grid",
    paragraphs: [
      "NEW DELHI — The Union Cabinet cleared final funding and land-integration milestones on Friday for a 1,640-kilometre solar-backed Dedicated Freight and Coastal Port Corridor spanning Gujarat, Maharashtra, Madhya Pradesh, Chhattisgarh, Odisha, and West Bengal.",
      "Under the blueprint prepared by the Ministry of Railways and the National Highway & Logistics Council, traction substations along the route will draw 70% of daytime power from captive utility solar parks in Kutch and central India.",
      "Logistics economists say double-stack container trains running at 100 km/h will sharply bring down India's freight cost as a share of GDP—helping electronics, auto-component, and textile exporters meet tighter European and Southeast Asian delivery windows.",
      "Independent supply-chain analysts noted that seamless port-gate customs digitisation at JNPT, Mundra, and Paradip will be equally critical to unlocking the full ₹1.12 lakh crore infrastructure outlay.",
      "Tender packages for signalling automation and regenerative-braking locomotives are scheduled to open next month, with first commercial runs targeted for late 2028."
    ],
    comments: [
      { author: "Vikram Nair", time: "9m ago", text: "Double-stack electric corridors linking western factories directly to eastern ports is huge for MSME exporters." },
      { author: "Sneha Kulkarni", time: "3m ago", text: "Good to see captive solar traction baked into the rail corridor from day one." }
    ]
  },
  {
    id: "art-2",
    category: "Technology",
    title: "Bengaluru Silicon Consortium Unveils Edge AI Chip Cutting Inference Power by 70%",
    deck: "Designed under the India Semiconductor Mission, the processor enables multilingual voice and medical diagnostics offline on low-wattage devices.",
    author: "Rhea Menon",
    role: "Bengaluru Tech Bureau",
    publishedAt: "38 mins ago",
    readTime: "5 min read",
    isBreaking: true,
    isSecondaryHero: true,
    views: 49800,
    palette: ["#1e1b4b", "#312e81", "#a78bfa"],
    motif: "grid",
    paragraphs: [
      "BENGALURU — A joint engineering team of Indian fabless startups and IIT researchers demonstrated a hybrid compute-in-memory AI accelerator on Thursday that slashes inference energy draw by 70%.",
      "Crucially for India's public digital infrastructure, the chip is tuned to run Indic-language speech recognition and primary healthcare triage models locally on tablets and rural kiosk terminals without constant 4G/5G connectivity.",
      "Pilot deployments with district hospitals in Karnataka and Tamil Nadu showed sub-second response times while consuming under 8 watts—allowing uninterrupted operation on compact solar-battery setups."
    ],
    comments: [
      { author: "Karthik R.", time: "18m ago", text: "Offline Indic voice models on low-power hardware will unlock real rural adoption." }
    ]
  },
  {
    id: "art-3",
    category: "Business",
    title: "UPI Cross-Border Merchant Settlement Expands to Seven New Asian & Gulf Markets",
    deck: "Indian travellers and MSME digital exporters can now settle instant rupee-denominated invoices across more than 240,000 overseas merchant terminals.",
    author: "Siddharth Iyer",
    role: "Mumbai Markets & Fintech",
    publishedAt: "1 hr ago",
    readTime: "4 min read",
    isBreaking: false,
    isSecondaryHero: true,
    views: 43500,
    palette: ["#14532d", "#166534", "#4ade80"],
    motif: "city",
    paragraphs: [
      "MUMBAI — NPCI International and partner central banks announced an expansion of real-time QR merchant acceptance across seven additional corridors in Southeast Asia and the Gulf Cooperation Council on Thursday.",
      "For Indian small businesses and freelancers, the updated settlement rail reduces FX reconciliation delays from three business days to near-instant confirmation with transparent mid-market spreads.",
      "Banking analysts on Dalal Street noted that rising cross-border UPI volumes are also accelerating fintech API adoption at GIFT City's international financial hub."
    ],
    comments: []
  },
  {
    id: "art-4",
    category: "Politics",
    title: "Parliamentary Panel Proposes Real-Time Transparency Norms for Digital Political Ads",
    deck: "Draft framework recommends verified advertiser KYC and public spending archives across news portals, video apps, and social platforms.",
    author: "Nandini Bhardwaj",
    role: "Parliament & Policy",
    publishedAt: "2 hrs ago",
    readTime: "5 min read",
    isBreaking: true,
    isSecondaryHero: true,
    views: 33200,
    palette: ["#450a0a", "#7f1d1d", "#f87171"],
    motif: "city",
    paragraphs: [
      "NEW DELHI — A bipartisan Parliamentary Standing Committee tabled recommendations on Thursday urging standardized, real-time public disclosures for sponsored political and civic advocacy campaigns online.",
      "Under the proposed norms, ad networks and major Indian digital publishers would display verified sponsor names, state-level targeting criteria, and expenditure bands within 24 hours of ad activation.",
      "Industry bodies including the Advertising Standards Council and digital publisher alliances welcomed uniform labelling rules that distinguish legitimate brand advertising from campaign messaging."
    ],
    comments: []
  },
  {
    id: "art-5",
    category: "World",
    title: "India–Mediterranean Maritime & Clean-Hydrogen Trade Corridor Advances at Ministerial Meet",
    deck: "Port operators from Mumbai, Mundra, Haifa, and Piraeus align on green-shipping bunkering standards and unified customs e-bills.",
    author: "Kabir Sengupta",
    role: "Diplomatic Affairs",
    publishedAt: "3 hrs ago",
    readTime: "5 min read",
    isBreaking: false,
    views: 29400,
    palette: ["#0f172a", "#1d4ed8", "#38bdf8"],
    motif: "globe",
    paragraphs: [
      "NEW DELHI — Senior maritime and trade officials from India, the Gulf, and Mediterranean partner states agreed Thursday on a unified digital bill-of-lading protocol aimed at trimming container turnaround times along the IMEC sea-land corridor.",
      "Green ammonia and hydrogen bunkering trials between Kandla and Mediterranean ports are slated to begin next year, giving Indian clean-fuel exporters early priority berths."
    ],
    comments: []
  },
  {
    id: "art-6",
    category: "Science",
    title: "NIOT & ISRO Autonomous Deep-Ocean Gliders Map Bay of Bengal Thermal Ecosystems",
    deck: "Acoustic telemetry from 4,000 metres below surface improves cyclone intensity forecasts and reveals heat-resilient marine enzymes.",
    author: "Dr. Kavita Krishnan",
    role: "Science & Space Desk",
    publishedAt: "4 hrs ago",
    readTime: "6 min read",
    isBreaking: false,
    views: 26700,
    palette: ["#042f2e", "#115e59", "#2dd4bf"],
    motif: "wave",
    paragraphs: [
      "CHENNAI — Scientists at the National Institute of Ocean Technology (NIOT), working alongside ISRO satellite telemetry teams, completed a 120-day deep-sea survey of the Bay of Bengal abyssal ridge.",
      "Beyond discovering heat-tolerant marine microbes useful in industrial bioprocessing, the fleet's continuous subsurface temperature profiles have already improved 72-hour cyclone intensification models along India's eastern coast."
    ],
    comments: []
  },
  {
    id: "art-7",
    category: "Sports",
    title: "How Real-Time Ball-Tracking Telemetry Is Reshaping IPL & Ranji Death-Bowling Tactics",
    deck: "Analysts at Mumbai and Bengaluru academies now measure seam release angles and yorker dispersion margins to the millimetre.",
    author: "Rohan Malhotra",
    role: "Cricket & Analytics",
    publishedAt: "5 hrs ago",
    readTime: "4 min read",
    isBreaking: false,
    views: 54100,
    palette: ["#0c4a6e", "#0369a1", "#38bdf8"],
    motif: "stadium",
    paragraphs: [
      "MUMBAI — Walk into a domestic cricket performance lab in Mumbai or Bengaluru today and speed-gun readouts are only half the story. Bowling coaches now track seam-axis stability and release-point consistency across 24-ball death-overs simulations.",
      "With batting strike rates climbing across both the IPL and domestic white-ball tournaments, captains are relying on live matchup heatmaps to adjust fine-leg and deep-point angles ball by ball."
    ],
    comments: []
  },
  {
    id: "art-8",
    category: "Culture",
    title: "Why Independent Print Editions & Regional Newsletters Are Booming in India's Tier-2 Cities",
    deck: "Readers in Jaipur, Kochi, Pune, and Lucknow are choosing calm, curated journalism paired with respectful local brand sponsorships.",
    author: "Ananya Chatterjee",
    role: "Media & Culture Critic",
    publishedAt: "6 hrs ago",
    readTime: "5 min read",
    isBreaking: false,
    views: 22900,
    palette: ["#3b0764", "#581c87", "#e879f9"],
    motif: "wave",
    paragraphs: [
      "PUNE — Across college towns and fast-growing Tier-2 commercial centres, a new wave of bilingual weekend print broadsheets and morning email briefings is building loyal paid and ad-supported readerships.",
      "Publishers say readers tired of clickbait alerts value crisp reporting on civic infrastructure, regional startups, and culture—while local and national brands see far stronger recall in clutter-free ad slots."
    ],
    comments: []
  },
  {
    id: "art-9",
    category: "Opinion",
    title: "Why Human-Edited Front Pages Still Matter Amid India's Hyper-Active Social Feeds",
    deck: "Editorial judgment and verification cannot be replaced by engagement-hungry recommendation loops.",
    author: "Meera Subramanian",
    role: "Editorial Board",
    publishedAt: "3 hrs ago",
    readTime: "4 min read",
    isBreaking: false,
    views: 19400,
    palette: ["#18181b", "#27272a", "#f87171"],
    motif: "grid",
    paragraphs: [
      "In a country adding tens of millions of mobile-first readers every year, unchecked algorithmic amplification routinely rewards sensationalism over verified reporting. A human-edited front page makes a clear commitment: context and accuracy come first.",
      "Sustainable digital newsrooms in India thrive when credible journalism is paired with transparent, cleanly designed commercial ad spaces rather than intrusive popups."
    ],
    comments: []
  },
  {
    id: "art-10",
    category: "Opinion",
    title: "Indian Brands Are Moving Beyond Cookie Tracking Toward High-Trust Editorial Context",
    deck: "Contextual placements beside business, tech, and policy reporting consistently beat noisy retargeting banners.",
    author: "Vikramaditya Rao",
    role: "Media Strategy Columnist",
    publishedAt: "5 hrs ago",
    readTime: "4 min read",
    isBreaking: false,
    views: 17100,
    palette: ["#172554", "#1e3a8a", "#60a5fa"],
    motif: "city",
    paragraphs: [
      "Under India's Digital Personal Data Protection framework, marketers are rethinking how they reach decision-makers without invasive third-party trackers.",
      "Contextual sponsorships inside trusted newsrooms—whether a fintech brand beside Dalal Street coverage or an EV fleet maker on an infrastructure report—deliver measurable brand lift while keeping reader trust intact."
    ],
    comments: []
  },
  {
    id: "art-11",
    category: "Opinion",
    title: "Indian Cities Must Build Shade Corridors Alongside Every New Metro Line",
    deck: "Tree canopies, permeable footpaths, and cool roofs can lower street-level heat stress by up to 5.5°C.",
    author: "Dr. Farhan Siddiqui",
    role: "Urban Climate Fellow",
    publishedAt: "7 hrs ago",
    readTime: "3 min read",
    isBreaking: false,
    views: 15800,
    palette: ["#064e3b", "#047857", "#34d399"],
    motif: "wave",
    paragraphs: [
      "As peak summer temperatures test power grids from Delhi-NCR to Nagpur and Ahmedabad, last-mile walking routes to metro stations remain dangerously exposed. Integrating shaded walkways into municipal capital budgets is no longer optional."
    ],
    comments: []
  }
];

// Standard IAB + Editorial Ad Space Inventory (Localized for India in INR)
window.AD_SLOTS = [
  {
    id: "leaderboard-top",
    name: "Top Leaderboard Banner",
    iabType: "IAB 970×90 / 728×90",
    layout: "horizontal",
    cpm: "₹240 CPM",
    monthlyImpressions: "2.2M",
    description: "High-visibility prime placement directly above the masthead across desktop and mobile web."
  },
  {
    id: "mid-billboard",
    name: "Front-Page Mid Billboard",
    iabType: "IAB 970×120 Fluid",
    layout: "horizontal",
    cpm: "₹210 CPM",
    monthlyImpressions: "1.6M",
    description: "Full-column editorial break separating the Top Stories hero package from Latest Dispatches."
  },
  {
    id: "sidebar-mpu",
    name: "Sidebar Medium Rectangle",
    iabType: "IAB 300×250 MPU",
    layout: "vertical",
    cpm: "₹180 CPM",
    monthlyImpressions: "1.9M",
    description: "Above-the-fold right-rail unit anchored next to top India stories and Most Read."
  },
  {
    id: "sidebar-halfpage",
    name: "Sticky Half-Page Skyscraper",
    iabType: "IAB 300×600",
    layout: "vertical",
    cpm: "₹310 CPM",
    monthlyImpressions: "1.1M",
    description: "Sticky high-impact vertical showcase that stays visible as readers scroll through dispatches."
  },
  {
    id: "native-infeed",
    name: "In-Feed Native Sponsored Card",
    iabType: "Native Grid Card",
    layout: "vertical",
    cpm: "₹250 CPM",
    monthlyImpressions: "1.4M",
    description: "ASCI-compliant Partner Story card integrated seamlessly inside the main news grid."
  },
  {
    id: "in-article",
    name: "In-Article Mid-Read Banner",
    iabType: "IAB 680×120",
    layout: "horizontal",
    cpm: "₹340 CPM",
    monthlyImpressions: "980K",
    description: "High-attention unit embedded mid-story inside the distraction-free Article Reader."
  },
  {
    id: "sticky-footer",
    name: "Sticky Anchor Footer Bar",
    iabType: "IAB 728×90 Anchor",
    layout: "horizontal",
    cpm: "₹150 CPM",
    monthlyImpressions: "2.6M",
    description: "Persistent, reader-dismissible bottom viewport banner ideal for pan-India reach campaigns."
  }
];

// Default Indian Sponsor & House Campaigns
window.DEFAULT_AD_CAMPAIGNS = {
  "leaderboard-top": {
    sponsor: "BharatCloud Infra",
    badge: "ADVERTISEMENT",
    headline: "Host DPDP-Compliant Cloud & AI Workloads Across Mumbai, Delhi & Hyderabad",
    copy: "100% data residency in India with 99.995% SLA. Claim ₹25,000 in startup launch credits.",
    cta: "Start Free Trial",
    url: "#advertise",
    color: "#1d4ed8",
    theme: "dark",
    imageUrl: "",
    impressions: 24800,
    clicks: 540
  },
  "mid-billboard": {
    sponsor: "Artha Treasury Desk",
    badge: "SPONSORED",
    headline: "Smarter Corporate Treasury & G-Sec Liquidity for Indian CFOs",
    copy: "Automate idle working capital sweeps into RBI T-Bills and AAA debt with instant T+0 liquidity.",
    cta: "Explore Yields",
    url: "#advertise",
    color: "#0f766e",
    theme: "accent",
    imageUrl: "",
    impressions: 18420,
    clicks: 392
  },
  "sidebar-mpu": {
    sponsor: "IndiMetrics Analytics",
    badge: "ADVERTISEMENT",
    headline: "Privacy-First Attribution Built for Indian D2C & Fintech Teams",
    copy: "Track UPI, web, and app conversions accurately without third-party cookies.",
    cta: "Book Demo",
    url: "#advertise",
    color: "#7c3aed",
    theme: "editorial",
    imageUrl: "",
    impressions: 19650,
    clicks: 348
  },
  "sidebar-halfpage": {
    sponsor: "Vayu EV Commercial",
    badge: "SPONSORED",
    headline: "Electrify Your Last-Mile & Intercity Fleet Across 22 Indian Cities",
    copy: "Turnkey fast-charging hubs, telematics dashboard, and 5-year battery warranty tailored for Indian fleet operators.",
    cta: "Calculate Fleet ROI",
    url: "#advertise",
    color: "#ea580c",
    theme: "dark",
    imageUrl: "",
    impressions: 14120,
    clicks: 318
  },
  "native-infeed": {
    sponsor: "SuryaGrid Industrial",
    badge: "PARTNER STORY",
    headline: "How Pune & Chennai Factories Are Slashing Power Bills 38% With Open-Access Solar",
    copy: "Inside the captive renewable storage playbook helping mid-cap Indian manufacturers stay globally competitive.",
    cta: "Read Case Study",
    url: "#advertise",
    color: "#b45309",
    theme: "editorial",
    imageUrl: "",
    impressions: 15890,
    clicks: 425
  },
  "in-article": {
    sponsor: "The India Dispatch Studio",
    badge: "SPONSORED",
    headline: "Place Your Brand Inside High-Attention Indian Journalism",
    copy: "Reach policy leaders, founders, and investors inside deep reads. Customize this slot live in Ad Studio.",
    cta: "Customize Ad Slot",
    url: "#advertise",
    color: "#b91c1c",
    theme: "accent",
    imageUrl: "",
    impressions: 11240,
    clicks: 294
  },
  "sticky-footer": {
    sponsor: "India Dispatch Ad Network",
    badge: "ADVERTISEMENT",
    headline: "Launch your pan-India display or native ad campaign in 30 seconds — starting ₹150 CPM.",
    copy: "Self-serve IAB ad spaces with live preview, INR rate card, and click telemetry.",
    cta: "Open Ad Studio",
    url: "#advertise",
    color: "#111827",
    theme: "dark",
    imageUrl: "",
    impressions: 28900,
    clicks: 512
  }
};
