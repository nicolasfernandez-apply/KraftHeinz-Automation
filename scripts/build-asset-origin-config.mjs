/**
 * Builds the asset-origin audit config from workflow inputs (env vars) so the
 * GitHub Action can take the same parameters as asset-origin.config.json.
 *
 * Usage: node scripts/build-asset-origin-config.mjs <output-path>
 *
 * Env (all optional, comma- or newline-separated lists where noted):
 *   AO_URLS       page URLs            AO_SITEMAP   a single sitemap URL
 *   AO_BASE_URLS  allowed hosts        AO_IGNORE    URL fragments to skip
 *   AO_MAX_URLS   cap on pages (number)
 * At least one of AO_URLS / AO_SITEMAP and AO_BASE_URLS is required.
 */
import fs from 'fs';

const list = (v) => (v ?? '').split(/[\n,]/).map((s) => s.trim()).filter(Boolean);

const out = process.argv[2];
if (!out) { console.error('Usage: build-asset-origin-config.mjs <output-path>'); process.exit(2); }

const urls = list(process.env.AO_URLS);
const sitemap = (process.env.AO_SITEMAP ?? '').trim();
const baseUrls = list(process.env.AO_BASE_URLS);
const ignore = list(process.env.AO_IGNORE);
const maxUrls = parseInt(process.env.AO_MAX_URLS ?? '', 10);

const errors = [];
if (urls.length === 0 && !sitemap) errors.push('Provide "urls", "sitemap", or both.');
if (baseUrls.length === 0) errors.push('Provide at least one base URL.');
if (errors.length) { errors.forEach((e) => console.error(`::error::${e}`)); process.exit(1); }

const config = {
  ...(urls.length ? { urls } : {}),
  ...(sitemap ? { sitemap } : {}),
  baseUrls,
  ...(ignore.length ? { ignore } : {}),
  ...(maxUrls > 0 ? { maxUrls } : {}),
};
fs.writeFileSync(out, JSON.stringify(config, null, 2));
console.log(`Wrote ${out}:\n${JSON.stringify(config, null, 2)}`);
