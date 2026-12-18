// Resolves a sitemap (following sitemap indexes) to page URLs and prints them as a JSON array.
// Used by tests/audits/asset-origin-audit.spec.ts, which needs the URL list synchronously
// at load time to define one Playwright test per URL.
// A real browser is used because the site's bot protection rejects plain HTTP requests.
import { chromium } from '@playwright/test';

const sitemapUrl = process.argv[2];
if (!sitemapUrl) { console.error('Usage: resolve-sitemap.mjs <sitemap-url>'); process.exit(2); }

const TIMEOUT = 30_000;
const extractLocs = (xml) =>
  [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1].trim().replace(/&amp;/g, '&'));

const browser = await chromium.launch();
try {
  const context = await browser.newContext({ ignoreHTTPSErrors: true });
  const page = await context.newPage();
  await page.goto(new URL(sitemapUrl).origin, { waitUntil: 'domcontentloaded', timeout: TIMEOUT }).catch(() => {});

  const pages = new Set();
  const visited = new Set();
  const queue = [sitemapUrl];
  while (queue.length) {
    const current = queue.shift();
    if (visited.has(current)) continue;
    visited.add(current);
    try {
      await page.goto(current, { waitUntil: 'domcontentloaded', timeout: TIMEOUT });
      const xml = await page.content();
      const locs = extractLocs(xml);
      const isIndex = /<sitemapindex/i.test(xml);
      console.error(`[sitemap] ${current} → ${locs.length} ${isIndex ? 'sitemap(s)' : 'URL(s)'}`);
      for (const loc of locs) {
        if (isIndex || /\.xml(\.gz)?(\?.*)?$/i.test(loc)) queue.push(loc);
        else pages.add(loc);
      }
    } catch (err) {
      console.error(`[sitemap] Failed to fetch ${current}: ${String(err.message).split('\n')[0]}`);
    }
  }
  process.stdout.write(JSON.stringify([...pages]));
} finally {
  await browser.close();
}
