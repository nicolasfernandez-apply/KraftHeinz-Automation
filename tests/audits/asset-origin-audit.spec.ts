/**
 * Audit — Asset Origin
 *
 * Reads asset-origin.config.json. For every page (an explicit "urls" list and/or
 * every URL of a "sitemap", following sitemap indexes) it collects all image and
 * video references from:
 *   - the rendered DOM (img/picture/video/iframe/CSS backgrounds)
 *   - og:/twitter: meta tags and icon links
 *   - inline JSON (JSON-LD, __NEXT_DATA__, application/json scripts)
 *   - image/media network requests the browser actually made
 * and reports every asset whose hostname is not one of the "baseUrls".
 *
 * One Playwright test per URL (failing when the page has off-origin assets).
 * Output: reports/asset-origin/asset-origin-<timestamp>.{json,html}, written by
 *         utils/audits/asset-origin-reporter.ts when the run ends.
 * Config: asset-origin.config.json (project root, or ASSET_ORIGIN_CONFIG)
 * Run:    npm run audit:asset-origin
 */

import { test, Page } from '@playwright/test';
import { execFileSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import {
  collectStaticAssets,
  gradeAssets,
  parseBaseUrls,
  startNetworkCapture,
  PageAuditResult,
} from '../../utils/audits/asset-origin-checker';

interface AssetOriginConfig {
  /** Explicit pages to audit. Combined with "sitemap" when both are given. */
  urls?: string[];
  /** A single sitemap (or sitemap index) URL. Combined with "urls" when both are given. */
  sitemap?: string;
  /** Hostnames (or host + path prefix) every asset must come from. */
  baseUrls: string[];
  /** URL fragments to skip (third-party chrome such as cookie banners). */
  ignore?: string[];
  /** Cap on pages taken from the sitemap — handy for a trial run. */
  maxUrls?: number;
}

function loadConfig(): AssetOriginConfig {
  const configPath = process.env.ASSET_ORIGIN_CONFIG ?? path.resolve(process.cwd(), 'asset-origin.config.json');
  if (!fs.existsSync(configPath)) {
    throw new Error(
      `\nasset-origin.config.json not found: ${configPath}\n` +
        '  {\n    "sitemap": "https://example.com/sitemap.xml",   // OR "urls": ["https://example.com/a"]\n' +
        '    "baseUrls": ["cdn.example.com"]\n  }\n',
    );
  }
  let cfg: AssetOriginConfig;
  try {
    cfg = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  } catch (e) {
    throw new Error(`Could not parse ${configPath}: ${(e as Error).message}`);
  }
  const hasUrls = Array.isArray(cfg.urls) && cfg.urls.length > 0;
  const hasSitemap = typeof cfg.sitemap === 'string' && cfg.sitemap.trim() !== '';
  if (!hasUrls && !hasSitemap) {
    throw new Error('asset-origin.config.json must define "urls" (non-empty array), "sitemap" (string), or both.');
  }
  if (!Array.isArray(cfg.baseUrls) || cfg.baseUrls.length === 0) {
    throw new Error('asset-origin.config.json must define a non-empty "baseUrls" array.');
  }
  return cfg;
}

const PAGE_TIMEOUT_MS = 30_000;

/** Scrolls in steps so lazy-loaded assets attach and request before collecting. */
async function triggerLazyLoading(page: Page): Promise<void> {
  await page.evaluate(async () => {
    const step = window.innerHeight;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 250));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
}

/**
 * Playwright needs the test list synchronously, so a sitemap is resolved once in
 * the main process (scripts/resolve-sitemap.mjs) and shared with the workers via
 * an env var — workers re-load this file and must not re-fetch it.
 */
function resolveUrls(cfg: AssetOriginConfig): string[] {
  let urls: string[] = [...(cfg.urls ?? [])];
  if (cfg.sitemap?.trim()) {
    let fromSitemap: string[];
    if (process.env.ASSET_ORIGIN_SITEMAP_URLS) {
      fromSitemap = JSON.parse(process.env.ASSET_ORIGIN_SITEMAP_URLS);
    } else {
      console.log(`[sitemap] Resolving ${cfg.sitemap}…`);
      const out = execFileSync('node', [path.resolve(process.cwd(), 'scripts', 'resolve-sitemap.mjs'), cfg.sitemap.trim()], {
        encoding: 'utf8',
        maxBuffer: 256 * 1024 * 1024,
        stdio: ['ignore', 'pipe', 'inherit'],
      });
      fromSitemap = JSON.parse(out);
      if (fromSitemap.length === 0) throw new Error(`No page URLs found in sitemap ${cfg.sitemap}`);
      process.env.ASSET_ORIGIN_SITEMAP_URLS = JSON.stringify(fromSitemap);
    }
    // Explicit urls first, then the sitemap's pages.
    urls = [...urls, ...fromSitemap];
  }
  urls = [...new Set(urls.map((u) => u.trim()).filter(Boolean))];
  if (cfg.maxUrls && cfg.maxUrls > 0) urls = urls.slice(0, cfg.maxUrls);
  return urls;
}

const config = loadConfig();
const bases = parseBaseUrls(config.baseUrls);
const ignore = (config.ignore ?? []).map((s) => s.trim().toLowerCase()).filter(Boolean);
const urls = resolveUrls(config);

test.describe('Asset origin', () => {
  test.describe.configure({ timeout: 120_000 });

  for (const url of urls) {
    test(url, async ({ page }, testInfo) => {
      testInfo.annotations.push(
        { type: 'asset-origin-url', description: url },
        { type: 'asset-origin-base-urls', description: JSON.stringify(config.baseUrls) },
      );

      const capture = startNetworkCapture(page);
      let result: PageAuditResult;
      try {
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: PAGE_TIMEOUT_MS });
        await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
        await triggerLazyLoading(page);

        const found = [...(await collectStaticAssets(page)), ...capture.stop()];
        const { checked, failed } = gradeAssets(found, bases, ignore);
        result = { url, status: failed.length ? 'failed' : 'passed', assetsChecked: checked, failedAssets: failed };
      } catch (err) {
        capture.stop();
        result = { url, status: 'error', assetsChecked: 0, failedAssets: [], error: (err as Error).message.split('\n')[0] };
      }

      await testInfo.attach('asset-origin-result', { body: JSON.stringify(result), contentType: 'application/json' });
      if (result.failedAssets.length > 0) {
        await testInfo.attach('failed-assets', {
          body: result.failedAssets.map((a) => `${a.url}\n    ${a.kind} — ${a.sources.join(', ')}`).join('\n'),
          contentType: 'text/plain',
        });
      }

      // The prefixes and the "outcome" annotation let you tell the two failure kinds apart:
      //   Playwright report search: annot:outcome=asset-failure | annot:outcome=page-error
      //   Allure: categories in scripts/generate-allure-with-history.mjs match the prefixes.
      if (result.status === 'error') {
        testInfo.annotations.push({ type: 'outcome', description: 'page-error' });
        throw new Error(`[PAGE ERROR] Could not check page: ${result.error}`);
      }
      if (result.status === 'failed') {
        testInfo.annotations.push({ type: 'outcome', description: 'asset-failure' });
        throw new Error(
          `[ASSET ORIGIN] ${result.failedAssets.length} asset(s) not served from [${config.baseUrls.join(', ')}]:\n` +
            result.failedAssets.map((a) => `  - ${a.url}  (${a.sources.join(', ')})`).join('\n'),
        );
      }
    });
  }
});
