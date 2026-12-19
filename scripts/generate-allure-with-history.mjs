/**
 * Generates the Allure report from allure-results/.
 *
 * Before running this script the workflow is expected to have already:
 *   1. Run `npm run compare`  (produces allure-results/)
 *   2. Injected previous history into allure-results/history  (via cache step)
 *
 * This script then:
 *   1. Writes environment.properties  (visible in the Allure "Environment" widget)
 *   2. Writes executor.json           (visible in the Allure "Executor" section)
 *   3. Writes categories.json         (splits asset-origin failures from page errors)
 *   4. Runs `allure generate`         (produces allure-report/)
 */

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const ALLURE_RESULTS = 'allure-results';
const ALLURE_REPORT  = 'allure-report';

// ── Ensure allure-results directory exists ────────────────────────────────────
fs.mkdirSync(ALLURE_RESULTS, { recursive: true });

// ── Resolve which URL config was used ────────────────────────────────────────
const urlsConfig = process.env.URLS_CONFIG ?? 'urls.config.json';
let configLabel  = urlsConfig;

try {
  const raw   = fs.readFileSync(urlsConfig, 'utf8');
  const data  = JSON.parse(raw);
  const pairs = data.comparisons ?? [];
  configLabel = pairs.map((p) => p.name ?? p.previewUrl).join(', ');
} catch {
  // Non-fatal — use the file path as the label
}

// ── Write environment.properties ─────────────────────────────────────────────
// These key=value pairs appear in the Allure "Environment" widget.
const envProperties = [
  `Environment=Preview vs Production`,
  `Config=${urlsConfig}`,
  `Pages=${configLabel}`,
  `Generated=${new Date().toISOString()}`,
  `Run=${process.env.GITHUB_RUN_NUMBER ?? 'local'}`,
].join('\n');

fs.writeFileSync(path.join(ALLURE_RESULTS, 'environment.properties'), envProperties);
console.log('Written: environment.properties');

// ── Write executor.json ───────────────────────────────────────────────────────
// Shows in Allure as the "Executor" card (build name, link to CI run, etc.).
const runNumber  = process.env.GITHUB_RUN_NUMBER ?? '0';
const runId      = process.env.GITHUB_RUN_ID      ?? '0';
const repo       = process.env.GITHUB_REPOSITORY  ?? '';
const serverUrl  = process.env.GITHUB_SERVER_URL   ?? 'https://github.com';
const buildUrl   = repo ? `${serverUrl}/${repo}/actions/runs/${runId}` : '';

const executor = {
  name:        'GitHub Actions',
  type:        'github',
  buildName:   `Run #${runNumber}`,
  buildUrl,
  reportName:  'KraftHeinz URL Comparison — Allure Report',
};

fs.writeFileSync(
  path.join(ALLURE_RESULTS, 'executor.json'),
  JSON.stringify(executor, null, 2),
);
console.log('Written: executor.json');

// ── Write categories.json ─────────────────────────────────────────────────────
// Groups failures in the Allure "Categories" tab. Providing a categories.json
// replaces Allure's built-in ones, so the defaults are repeated at the end.
// The first two match the message prefixes thrown by the asset-origin audit.
const UNLABELLED = '^(?![\\s\\S]*\\[(ASSET ORIGIN|PAGE ERROR)\\])[\\s\\S]*$';
const categories = [
  { name: 'Asset origin: assets from forbidden hosts', matchedStatuses: ['failed'], messageRegex: '[\\s\\S]*\\[ASSET ORIGIN\\][\\s\\S]*' },
  { name: 'Page error: timeout / page did not load', matchedStatuses: ['failed', 'broken'], messageRegex: '[\\s\\S]*\\[PAGE ERROR\\][\\s\\S]*' },
  { name: 'Ignored tests', matchedStatuses: ['skipped'] },
  // Allure lists a test under EVERY category it matches, so the generic ones must
  // exclude the labelled failures above or those would appear twice.
  { name: 'Product defects', matchedStatuses: ['failed'], messageRegex: UNLABELLED },
  { name: 'Test defects', matchedStatuses: ['broken'], messageRegex: UNLABELLED },
];

fs.writeFileSync(
  path.join(ALLURE_RESULTS, 'categories.json'),
  JSON.stringify(categories, null, 2),
);
console.log('Written: categories.json');

// ── Generate Allure report ────────────────────────────────────────────────────
console.log(`\nGenerating Allure report from ${ALLURE_RESULTS}/ → ${ALLURE_REPORT}/`);

execSync(
  `npx allure generate ${ALLURE_RESULTS} --clean -o ${ALLURE_REPORT}`,
  { stdio: 'inherit' },
);

console.log(`\nAllure report ready at: ${path.resolve(ALLURE_REPORT)}/index.html`);
