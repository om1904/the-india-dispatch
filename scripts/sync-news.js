const { runNewsSync, syncState } = require("../server.js");

(async () => {
  console.log("Running scheduled India & Google News sync for GitHub Pages...");
  const payload = await runNewsSync("github-actions");
  clearTimeout(syncState.timer);
  console.log(
    `Done: ${payload.articles.length} articles across ${payload.meta.activeSources.length} active feeds.`
  );
  if (payload.meta.errors.length) {
    console.log(`Skipped/unavailable feeds (${payload.meta.errors.length}):`, payload.meta.errors.slice(0, 4));
  }
})();
