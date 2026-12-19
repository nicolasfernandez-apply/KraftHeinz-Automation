/**
 * Builds the asset-origin audit config from workflow inputs (env vars) so the
 * GitHub Action can take the same parameters as asset-origin.config.json.
 *
 * Usage: node scripts/build-asset-origin-config.mjs <output-path>
 *
 * Env (all optional, comma- or newline-separated lists where noted):
 *   AO_URLS       page URLs            AO_SITEMAP   a single sitemap URL
 *   AO_FORBIDDEN_HOSTS  hosts no asset may come from (host, host/path, *.domain.com)
 *   AO_MAX_URLS   cap on pages (number)
 * At least one of AO_URLS / AO_SITEMAP and AO_FORBIDDEN_HOSTS is required.
 */
import fs from 'fs';

const list = (v) => (v ?? '').split(/[\n,]/).map((s) => s.trim()).filter(Boolean);

const out = process.argv[2];
if (!out) { console.error('Usage: build-asset-origin-config.mjs <output-path>'); process.exit(2); }

const urls = list(process.env.AO_URLS);
const sitemap = (process.env.AO_SITEMAP ?? '').trim();
const forbiddenHosts = list(process.env.AO_FORBIDDEN_HOSTS);
const maxUrls = parseInt(process.env.AO_MAX_URLS ?? '', 10);

const errors = [];
if (urls.length === 0 && !sitemap) errors.push('Provide "urls", "sitemap", or both.');
if (forbiddenHosts.length === 0) errors.push('Provide at least one forbidden host.');
if (errors.length) { errors.forEach((e) => console.error(`::error::${e}`)); process.exit(1); }

const config = {
  ...(urls.length ? { urls } : {}),
  ...(sitemap ? { sitemap } : {}),
  forbiddenHosts,
  ...(maxUrls > 0 ? { maxUrls } : {}),
};
fs.writeFileSync(out, JSON.stringify(config, null, 2));
console.log(`Wrote ${out}:\n${JSON.stringify(config, null, 2)}`);
