const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const PORT = Number(process.env.PORT) || 3000;
const ROOT = __dirname;
const CACHE_FILE = path.join(ROOT, "live-news.json");
const USER_STORIES_FILE = path.join(ROOT, "user-stories.json");
const DEFAULT_SYNC_MINUTES = Math.max(1, Number(process.env.SYNC_INTERVAL_MINUTES) || 15);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon"
};

// Live Google News (India) + Independent & Major Indian News RSS Feeds
const NEWS_FEEDS = [
  {
    name: "Google News · India Top & Trending",
    sourceType: "Google News",
    defaultCategory: "India",
    url: "https://news.google.com/rss?hl=en-IN&gl=IN&ceid=IN:en"
  },
  {
    name: "Google News · Nation",
    sourceType: "Google News",
    defaultCategory: "India",
    url: "https://news.google.com/rss/headlines/section/topic/NATION?hl=en-IN&gl=IN&ceid=IN:en"
  },
  {
    name: "Google News · Business & Markets",
    sourceType: "Google News",
    defaultCategory: "Business",
    url: "https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=en-IN&gl=IN&ceid=IN:en"
  },
  {
    name: "Google News · Technology",
    sourceType: "Google News",
    defaultCategory: "Technology",
    url: "https://news.google.com/rss/headlines/section/topic/TECHNOLOGY?hl=en-IN&gl=IN&ceid=IN:en"
  },
  {
    name: "Google News · Cricket & Sports",
    sourceType: "Google News",
    defaultCategory: "Sports",
    url: "https://news.google.com/rss/headlines/section/topic/SPORTS?hl=en-IN&gl=IN&ceid=IN:en"
  },
  {
    name: "Google News · Science",
    sourceType: "Google News",
    defaultCategory: "Science",
    url: "https://news.google.com/rss/headlines/section/topic/SCIENCE?hl=en-IN&gl=IN&ceid=IN:en"
  },
  {
    name: "Google News · World",
    sourceType: "Google News",
    defaultCategory: "World",
    url: "https://news.google.com/rss/headlines/section/topic/WORLD?hl=en-IN&gl=IN&ceid=IN:en"
  },
  {
    name: "Google News · हिंदी मुख्य समाचार",
    sourceType: "Google News",
    defaultCategory: "Hindi",
    isHindi: true,
    url: "https://news.google.com/rss?hl=hi&gl=IN&ceid=IN:hi"
  },
  {
    name: "Google News · हिंदी भारत",
    sourceType: "Google News",
    defaultCategory: "Hindi",
    isHindi: true,
    url: "https://news.google.com/rss/headlines/section/topic/NATION?hl=hi&gl=IN&ceid=IN:hi"
  },
  {
    name: "BBC News हिंदी",
    sourceType: "Indian Press",
    defaultCategory: "Hindi",
    isHindi: true,
    url: "https://feeds.bbci.co.uk/hindi/rss.xml"
  },
  {
    name: "NDTV India",
    sourceType: "Indian Press",
    defaultCategory: "India",
    url: "https://feeds.feedburner.com/ndtvnews-india-news"
  },
  {
    name: "Newslaundry (Independent)",
    sourceType: "Independent",
    defaultCategory: "Culture",
    url: "https://www.newslaundry.com/stories.rss"
  },
  {
    name: "The Hindu · National",
    sourceType: "Indian Press",
    defaultCategory: "India",
    url: "https://www.thehindu.com/news/national/feeder/default.rss"
  },
  {
    name: "The Indian Express · India",
    sourceType: "Indian Press",
    defaultCategory: "India",
    url: "https://indianexpress.com/section/india/feed/"
  },
  {
    name: "Mint · Business & Economy",
    sourceType: "Indian Press",
    defaultCategory: "Business",
    url: "https://www.livemint.com/rss/news"
  }
];

const CATEGORY_PALETTES = {
  India: { palette: ["#0f172a", "#1e3a5f", "#f97316"], motif: "grid" },
  Hindi: { palette: ["#7c2d12", "#c2410c", "#fb923c"], motif: "grid" },
  World: { palette: ["#0f172a", "#1d4ed8", "#38bdf8"], motif: "globe" },
  Business: { palette: ["#14532d", "#166534", "#4ade80"], motif: "city" },
  Technology: { palette: ["#1e1b4b", "#312e81", "#a78bfa"], motif: "grid" },
  Politics: { palette: ["#450a0a", "#7f1d1d", "#f87171"], motif: "city" },
  Science: { palette: ["#042f2e", "#115e59", "#2dd4bf"], motif: "orbit" },
  Culture: { palette: ["#3b0764", "#581c87", "#e879f9"], motif: "wave" },
  Sports: { palette: ["#0c4a6e", "#0369a1", "#38bdf8"], motif: "stadium" },
  Opinion: { palette: ["#18181b", "#27272a", "#f87171"], motif: "grid" }
};

const STOP_WORDS = new Set([
  "about", "after", "again", "against", "amid", "among", "another", "around", "because",
  "before", "being", "between", "billion", "could", "daily", "during", "every", "first",
  "found", "from", "government", "india", "indian", "into", "latest", "major", "million",
  "minister", "month", "more", "national", "news", "other", "over", "people", "percent",
  "report", "reports", "says", "second", "several", "should", "since", "state", "states",
  "still", "study", "their", "there", "these", "they", "third", "this", "those", "three",
  "today", "under", "until", "update", "updates", "what", "when", "where", "which", "while",
  "with", "within", "without", "would", "year", "years", "your"
]);

function decodeEntities(str) {
  if (!str) return "";
  const named = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    nbsp: " ",
    lsquo: "\u2018",
    rsquo: "\u2019",
    ldquo: "\u201C",
    rdquo: "\u201D",
    ndash: "\u2013",
    mdash: "\u2014",
    hellip: "..."
  };
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(parseInt(num, 10)))
    .replace(/&([a-zA-Z]+);/g, (m, name) => (name in named ? named[name] : m));
}

function stripHtml(html) {
  return decodeEntities(String(html || ""))
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTag(block, tagName) {
  const re = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, "i");
  const match = block.match(re);
  return match ? match[1].trim() : "";
}

function extractAttr(block, tagName, attrName) {
  const re = new RegExp(`<${tagName}[^>]*\\b${attrName}=["']([^"']+)["'][^>]*>`, "i");
  const match = block.match(re);
  return match ? decodeEntities(match[1]) : "";
}

function formatRelativeTime(dateInput) {
  const ts = new Date(dateInput).getTime();
  if (!Number.isFinite(ts)) return "Today";
  const diffMin = Math.max(1, Math.round((Date.now() - ts) / 60000));
  if (diffMin < 60) return `${diffMin} mins ago`;
  const diffHr = Math.round(diffMin / 60);
  if (diffHr < 24) return `${diffHr} hr${diffHr === 1 ? "" : "s"} ago`;
  const diffDay = Math.round(diffHr / 24);
  return `${diffDay} day${diffDay === 1 ? "" : "s"} ago`;
}

function categorizeText(text, fallback = "India") {
  const t = String(text || "").toLowerCase();
  if (/\b(cricket|ipl|bcci|ranji|rohit|kohli|bumrah|test match|odi|t20|fifa|olympic|badminton|chess|hockey|tennis)\b/.test(t)) {
    return "Sports";
  }
  if (/\b(rbi|sensex|nifty|sebi|upi|rupee|gdp|ipo|gst|stock|market|bank|fintech|startup|funding|economy|export|inflation)\b/.test(t)) {
    return "Business";
  }
  if (/\b(ai|artificial intelligence|semiconductor|chip|software|cyber|5g|cloud|google|apple|microsoft|tech|smartphone|robot)\b/.test(t)) {
    return "Technology";
  }
  if (/\b(isro|space|satellite|climate|ocean|quantum|vaccine|research|scientist|lunar|rocket|dna|solar)\b/.test(t)) {
    return "Science";
  }
  if (/\b(parliament|lok sabha|rajya sabha|election|bjp|congress|supreme court|cabinet|bill|minister|policy|governor)\b/.test(t)) {
    return "Politics";
  }
  if (/\b(opinion|editorial|column|commentary|viewpoint|perspective|essay)\b/.test(t)) {
    return "Opinion";
  }
  if (/\b(film|cinema|bollywood|music|festival|book|art|heritage|theatre|culture)\b/.test(t)) {
    return "Culture";
  }
  return fallback;
}

function buildInHouseReport({ title, cleanDesc, category, isHindi }) {
  if (isHindi) {
    return [
      `नई दिल्ली / मुंबई — ${title}। ${cleanDesc}`,
      `द इंडिया डिस्पैच हिंदी डेस्क के अनुसार, इस घटनाक्रम का सीधा असर संबंधित नीतिगत, आर्थिक और क्षेत्रीय प्राथमिकताओं पर देखने को मिल रहा है। विशेषज्ञ और स्थानीय प्रशासन लगातार स्थिति की समीक्षा कर रहे हैं।`,
      `इस विषय से जुड़े प्रमुख बिंदुओं में पारदर्शिता, समयबद्ध क्रियान्वयन और आम नागरिकों व बाजार पर पड़ने वाला व्यावहारिक प्रभाव शामिल है। आगामी चरण में संबंधित विभागों की आधिकारिक घोषणाओं पर नजर बनी हुई है।`,
      `द इंडिया डिस्पैच की संपादकीय टीम इस खबर से जुड़े हर नए अपडेट को सीधे इसी मंच पर प्रकाशित करती रहेगी।`
    ];
  }

  const sectionContext = {
    Business: "Dalal Street analysts and corporate treasury desks are tracking the development closely for signals on domestic liquidity, capital expenditure, and quarterly earnings momentum.",
    Technology: "India's engineering and enterprise product teams note that faster adoption and lower deployment costs remain decisive factors across metro and Tier-2 markets.",
    Politics: "Policy observers in New Delhi emphasize that parliamentary scrutiny, state-level coordination, and implementation timelines will shape the next phase.",
    Sports: "Coaching staff and team analysts point to tactical discipline, workload management, and data-driven preparation ahead of upcoming fixtures.",
    Science: "Indian researchers and technical institutions highlight how sustained telemetry and field validation strengthen long-term operational readiness.",
    World: "Diplomatic and trade desks note that supply-chain resilience and bilateral coordination continue to guide New Delhi's international engagements.",
    Culture: "Readers and media observers across India's metro and regional hubs increasingly favour verified, long-form reporting over noisy social timelines."
  };

  return [
    `NEW DELHI — ${cleanDesc}`,
    `According to The India Dispatch editorial brief on "${title}", stakeholders across policy and industry are assessing both immediate execution milestones and broader regional impact across India.`,
    sectionContext[category] ||
      "National and state-level observers note that administrative coordination, measurable delivery benchmarks, and public transparency will determine outcomes in the weeks ahead.",
    `The India Dispatch News Desk continues to monitor official briefings and verified field updates, bringing complete developments directly to readers on this platform.`
  ];
}

function parseFeedXML(xml, feedMeta) {
  const items = [];
  const rssMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  const atomMatches = rssMatches.length ? [] : xml.match(/<entry\b[\s\S]*?<\/entry>/gi) || [];
  const blocks = rssMatches.length ? rssMatches : atomMatches;

  for (const block of blocks.slice(0, 14)) {
    let rawTitle = stripHtml(extractTag(block, "title"));
    if (!rawTitle) continue;

    let link = stripHtml(extractTag(block, "link"));
    if (!link) {
      link = extractAttr(block, "link", "href");
    }

    const pubDateRaw =
      stripHtml(extractTag(block, "pubDate")) ||
      stripHtml(extractTag(block, "published")) ||
      stripHtml(extractTag(block, "updated"));

    if (feedMeta.sourceType === "Google News") {
      const dashIdx = rawTitle.lastIndexOf(" - ");
      if (dashIdx > 10) {
        rawTitle = rawTitle.slice(0, dashIdx).trim();
      }
    }

    const isHindi = Boolean(feedMeta.isHindi) || /[\u0900-\u097F]/.test(rawTitle);
    const rawDesc =
      extractTag(block, "description") ||
      extractTag(block, "summary") ||
      extractTag(block, "content:encoded") ||
      extractTag(block, "content");

    let cleanDesc = stripHtml(rawDesc);
    if (feedMeta.sourceType === "Google News" && cleanDesc.startsWith(rawTitle)) {
      cleanDesc = cleanDesc.slice(rawTitle.length).trim();
    }
    if (!cleanDesc || cleanDesc.length < 24) {
      cleanDesc = isHindi
        ? `${rawTitle} से जुड़ा ताज़ा राष्ट्रीय और क्षेत्रीय विवरण द इंडिया डिस्पैच डेस्क पर पढ़ें।`
        : `Developing report on ${rawTitle}, compiled by The India Dispatch News Desk.`;
    }
    if (cleanDesc.length > 240) {
      cleanDesc = cleanDesc.slice(0, 237).trimEnd() + "...";
    }

    const imageUrl =
      extractAttr(block, "media:content", "url") ||
      extractAttr(block, "media:thumbnail", "url") ||
      extractAttr(block, "enclosure", "url") ||
      "";

    const category = isHindi ? "Hindi" : categorizeText(`${rawTitle} ${cleanDesc}`, feedMeta.defaultCategory);
    const visual = CATEGORY_PALETTES[category] || CATEGORY_PALETTES.India;
    const timestamp = Number.isFinite(Date.parse(pubDateRaw)) ? Date.parse(pubDateRaw) : Date.now();
    const idHash = crypto.createHash("sha1").update(`${rawTitle}|${category}`).digest("hex").slice(0, 12);

    items.push({
      id: `live-${idHash}`,
      category,
      title: rawTitle,
      deck: cleanDesc,
      author: isHindi ? "द इंडिया डिस्पैच हिंदी डेस्क" : "The India Dispatch Desk",
      role: isHindi ? "हिंदी समाचार ब्यूरो" : `${category} Bureau`,
      sourceName: isHindi ? "हिंदी डेस्क" : "India Dispatch Wire",
      sourceType: feedMeta.sourceType,
      imageUrl: /^https?:\/\//i.test(imageUrl) ? imageUrl : "",
      publishedAt: formatRelativeTime(timestamp),
      timestamp,
      readTime: "3 min read",
      isLiveFeed: true,
      isBreaking: Date.now() - timestamp < 4 * 3600 * 1000,
      views: Math.max(4200, Math.round(52000 - Math.min(45000, (Date.now() - timestamp) / 1500))),
      palette: visual.palette,
      motif: visual.motif,
      paragraphs: buildInHouseReport({ title: rawTitle, cleanDesc, category, isHindi }),
      comments: []
    });
  }

  return items;
}

function deduplicateArticles(list) {
  const seenKeys = new Set();
  const out = [];

  for (const item of list) {
    const normTitle = item.title
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 58);

    if (!normTitle || seenKeys.has(normTitle)) continue;

    seenKeys.add(normTitle);
    out.push(item);
  }
  return out;
}

function extractTrendingTopics(articles) {
  const counts = new Map();
  for (const art of articles.slice(0, 45)) {
    const words = String(art.title || "").match(/\b[A-Z][a-zA-Z0-9-]{2,}\b/g) || [];
    for (const w of words) {
      const lower = w.toLowerCase();
      if (STOP_WORDS.has(lower)) continue;
      counts.set(w, (counts.get(w) || 0) + 1);
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([topic, count]) => ({ topic, count }));
}

function assignPlacements(articles) {
  // Sort newest first while ensuring a strong mix of English and Hindi stories
  const sorted = [...articles].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
  const english = sorted.filter((a) => a.category !== "Hindi").slice(0, 44);
  const hindi = sorted.filter((a) => a.category === "Hindi").slice(0, 16);
  const combined = [...english, ...hindi].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

  let heroAssigned = false;
  let secondaryCount = 0;
  return combined.map((art) => {
    const isHero = !heroAssigned && art.category !== "Hindi";
    if (isHero) heroAssigned = true;
    const isSecondaryHero = !isHero && art.category !== "Hindi" && secondaryCount < 3;
    if (isSecondaryHero) secondaryCount += 1;
    return {
      ...art,
      publishedAt: formatRelativeTime(art.timestamp),
      isHero,
      isSecondaryHero
    };
  });
}

// In-memory state + disk cache
const syncState = {
  articles: [],
  trendingTopics: [],
  lastUpdated: null,
  nextSyncAt: null,
  syncIntervalMinutes: DEFAULT_SYNC_MINUTES,
  activeSources: [],
  errors: [],
  isSyncing: false,
  lastManualRefreshMs: 0,
  timer: null
};

function loadCacheFromDisk() {
  try {
    if (!fs.existsSync(CACHE_FILE)) return;
    const raw = JSON.parse(fs.readFileSync(CACHE_FILE, "utf8"));
    if (Array.isArray(raw.articles) && raw.articles.length) {
      syncState.articles = raw.articles;
      syncState.trendingTopics = raw.trendingTopics || extractTrendingTopics(raw.articles);
      syncState.lastUpdated = raw.lastUpdated || null;
      syncState.activeSources = raw.activeSources || [];
    }
  } catch {
    // Ignore corrupt cache
  }
}

function saveCacheToDisk() {
  try {
    fs.writeFileSync(
      CACHE_FILE,
      JSON.stringify(
        {
          ok: true,
          lastUpdated: syncState.lastUpdated,
          activeSources: syncState.activeSources,
          trendingTopics: syncState.trendingTopics,
          articles: syncState.articles,
          meta: {
            lastUpdated: syncState.lastUpdated,
            syncIntervalMinutes: syncState.syncIntervalMinutes,
            totalArticles: syncState.articles.length,
            activeSources: syncState.activeSources
          }
        },
        null,
        2
      )
    );
  } catch {
    // Ignore disk write issues
  }
}

async function fetchSingleFeed(feed) {
  const res = await fetch(feed.url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; TheIndiaDispatchBot/1.0; +http://localhost)",
      Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9"
    },
    signal: AbortSignal.timeout(8000)
  });
  if (!res.ok) {
    throw new Error(`${feed.name}: HTTP ${res.status}`);
  }
  const xml = await res.text();
  const parsed = parseFeedXML(xml, feed);
  return { feedName: feed.name, items: parsed };
}

async function runNewsSync(reason = "scheduled") {
  if (syncState.isSyncing) return getApiPayload();
  syncState.isSyncing = true;

  const results = await Promise.allSettled(NEWS_FEEDS.map((f) => fetchSingleFeed(f)));
  const collected = [];
  const activeSources = [];
  const errors = [];

  results.forEach((result, i) => {
    const feed = NEWS_FEEDS[i];
    if (result.status === "fulfilled" && result.value.items.length > 0) {
      collected.push(...result.value.items);
      activeSources.push({
        name: feed.name,
        sourceType: feed.sourceType,
        count: result.value.items.length
      });
    } else {
      const msg = result.status === "rejected" ? result.reason?.message || "Fetch failed" : "No items parsed";
      errors.push(`${feed.name}: ${msg}`);
    }
  });

  if (collected.length > 0) {
    const merged = assignPlacements(deduplicateArticles(collected));
    syncState.articles = merged;
    syncState.trendingTopics = extractTrendingTopics(merged);
    syncState.lastUpdated = new Date().toISOString();
    syncState.activeSources = activeSources;
    syncState.errors = errors;
    saveCacheToDisk();
    console.log(`[NewsSync:${reason}] Synced ${merged.length} India & global stories from ${activeSources.length} feeds.`);
  } else {
    syncState.errors = errors;
    console.warn(`[NewsSync:${reason}] Could not reach upstream RSS feeds (${errors.length} errors); keeping cached/fallback stories.`);
  }

  syncState.isSyncing = false;
  scheduleNextSync();
  return getApiPayload();
}

function scheduleNextSync() {
  clearTimeout(syncState.timer);
  const intervalMs = syncState.syncIntervalMinutes * 60 * 1000;
  syncState.nextSyncAt = new Date(Date.now() + intervalMs).toISOString();
  syncState.timer = setTimeout(() => {
    runNewsSync("auto-interval").catch(() => {});
  }, intervalMs);
  if (typeof syncState.timer.unref === "function") {
    syncState.timer.unref();
  }
}

function loadUserStories() {
  try {
    if (!fs.existsSync(USER_STORIES_FILE)) return [];
    const data = JSON.parse(fs.readFileSync(USER_STORIES_FILE, "utf8"));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveUserStory(story) {
  const existing = loadUserStories();
  existing.unshift(story);
  fs.writeFileSync(USER_STORIES_FILE, JSON.stringify(existing.slice(0, 50), null, 2));
}

function getApiPayload() {
  const userStories = loadUserStories();
  const mergedArticles = [...userStories, ...syncState.articles];
  return {
    ok: true,
    articles: mergedArticles,
    trendingTopics: syncState.trendingTopics,
    meta: {
      lastUpdated: syncState.lastUpdated,
      nextSyncAt: syncState.nextSyncAt,
      syncIntervalMinutes: syncState.syncIntervalMinutes,
      totalArticles: mergedArticles.length,
      activeSources: syncState.activeSources,
      errors: syncState.errors,
      isSyncing: syncState.isSyncing
    }
  };
}

function readRequestBody(req) {
  return new Promise((resolve) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 64 * 1024) req.destroy();
    });
    req.on("end", () => resolve(body));
    req.on("error", () => resolve(""));
  });
}

function sendJSON(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(data));
}

async function handleRequest(req, res) {
  const urlPath = (req.url || "/").split("?")[0];

  if (urlPath === "/api/news" && req.method === "GET") {
    return sendJSON(res, 200, getApiPayload());
  }

  if (urlPath === "/api/news/refresh" && (req.method === "POST" || req.method === "GET")) {
    const now = Date.now();
    if (now - syncState.lastManualRefreshMs < 8000 && syncState.articles.length > 0) {
      return sendJSON(res, 200, { ...getApiPayload(), rateLimited: true });
    }
    syncState.lastManualRefreshMs = now;
    const payload = await runNewsSync("manual");
    return sendJSON(res, 200, payload);
  }

  if (urlPath === "/api/stories" && req.method === "POST") {
    const raw = await readRequestBody(req);
    try {
      const story = JSON.parse(raw || "{}");
      if (!story.title || !story.deck) {
        return sendJSON(res, 400, { ok: false, error: "Title and deck required" });
      }
      saveUserStory({ ...story, isUserSubmitted: true, timestamp: Date.now() });
      return sendJSON(res, 200, getApiPayload());
    } catch {
      return sendJSON(res, 400, { ok: false, error: "Invalid JSON" });
    }
  }

  if (urlPath === "/api/news/config" && req.method === "POST") {
    const raw = await readRequestBody(req);
    try {
      const body = JSON.parse(raw || "{}");
      const mins = Number(body.syncIntervalMinutes);
      if (Number.isFinite(mins) && mins >= 1 && mins <= 1440) {
        syncState.syncIntervalMinutes = Math.round(mins);
        scheduleNextSync();
      }
      return sendJSON(res, 200, getApiPayload());
    } catch {
      return sendJSON(res, 400, { ok: false, error: "Invalid JSON" });
    }
  }

  const safePath = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
  const fullPath = path.resolve(ROOT, safePath);

  if (!fullPath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.readFile(fullPath, (err, content) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(content);
  });
}

if (require.main === module) {
  loadCacheFromDisk();
  const server = http.createServer((req, res) => {
    handleRequest(req, res).catch((err) => {
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: err?.message || "Server error" }));
    });
  });

  server.listen(PORT, "127.0.0.1", () => {
    console.log(`The India Dispatch Auto-News Server running at http://127.0.0.1:${PORT}`);
    console.log(`Auto-sync interval: every ${syncState.syncIntervalMinutes} minute(s) from Google News India & Independent Indian feeds.`);
    runNewsSync("startup").catch(() => {});
  });
}

module.exports = {
  NEWS_FEEDS,
  parseFeedXML,
  categorizeText,
  deduplicateArticles,
  extractTrendingTopics,
  assignPlacements,
  handleRequest,
  runNewsSync,
  getApiPayload,
  syncState
};
