# The India Dispatch — Automated Indian News & Ad Space Platform

An editorial-grade Indian news website with **live automatic news updates** from Google News India and Indian press RSS feeds, paired with **7 IAB & native advertising spaces** and an interactive **Ad Studio**.

## Features
- **Automatic Daily & Trending News Updates**:
  - Fetches live India, Business, Technology, Sports (Cricket), Science, Politics, World, and Culture stories from Google News India and Indian outlets (*The Hindu*, *The Indian Express*, *Mint*, *Newslaundry*, and more).
  - Extracts live **Trending Today** topic chips and updates the Breaking Live Wire ticker automatically.
- **Built-In Ad Spaces & Commercial Studio**:
  - 7 ad placements: Top Leaderboard (`970×90`), Mid-Page Billboard, Sidebar MPU (`300×250`), Sticky Half-Page (`300×600`), In-Feed Native Partner Story, In-Article Mid-Read Banner, and Sticky Footer Anchor.
  - **Ad Slots Blueprint Mode** to inspect dimensions, INR CPM rates, and monthly reach.
  - **Self-Serve Ad Studio** to create/preview/publish custom ads live, inspect the INR rate card, and track impressions, clicks, and CTR.

## Run Locally (Full Node Auto-Sync Server)
```bash
node server.js
```
Then open `http://127.0.0.1:3000`.

## Embed in Google Sites
1. Open Google Sites → **Insert** → **Embed** → **By URL**.
2. Paste your live GitHub Pages URL (`https://om1904.github.io/the-india-dispatch/`).
