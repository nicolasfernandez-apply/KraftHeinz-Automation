/**
 * Prunes old Allure reports from the combined Pages artifact before it is uploaded.
 *
 * GitHub Pages rejects sites over 1 GB, and every history branch keeps every report
 * ever generated, so the deployed site only carries recent ones. The history
 * branches themselves are NOT modified — only the artifact being deployed.
 *
 * For every site folder under ROOT (found via its history.json) this:
 *   1. Deletes reports/<YYYY-MM-DDTHH-MM-SS-run-N>/ folders older than MAX_AGE_DAYS
 *      (the newest report of each site is always kept, so a dashboard is never empty).
 *   2. Removes those runs from history.json and their rows from index.html, and
 *      fixes the "Total Runs" counter, so the dashboard has no dead links.
 *
 * Usage: node scripts/prune-pages-artifact.mjs [root=.pages-artifact]
 * Env:   MAX_AGE_DAYS (default 30; the deploy workflow sets 14)
 */
import fs from 'fs';
import path from 'path';

const root = process.argv[2] ?? '.pages-artifact';
const maxAgeDays = Number(process.env.MAX_AGE_DAYS ?? 30);
const cutoff = Date.now() - maxAgeDays * 24 * 60 * 60 * 1000;

/** "2026-06-16T19-32-49-run-1" → epoch ms (UTC), or null when the name isn't a run stamp. */
function stampTime(name) {
  const m = name.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2})-(\d{2})-(\d{2})/);
  return m ? Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]) : null;
}

function findSites(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === 'reports') continue;
    findSites(path.join(dir, entry.name), out);
  }
  if (fs.existsSync(path.join(dir, 'history.json')) && fs.existsSync(path.join(dir, 'reports'))) out.push(dir);
  return out;
}

if (!fs.existsSync(root)) { console.error(`Root not found: ${root}`); process.exit(1); }

let totalRemoved = 0;
for (const site of findSites(root)) {
  const reportsDir = path.join(site, 'reports');
  const stamps = fs.readdirSync(reportsDir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && stampTime(e.name) !== null)
    .map((e) => e.name)
    .sort((a, b) => stampTime(b) - stampTime(a)); // newest first

  const removed = new Set(stamps.slice(1).filter((s) => stampTime(s) < cutoff)); // slice(1): keep newest
  for (const s of removed) fs.rmSync(path.join(reportsDir, s), { recursive: true, force: true });

  // history.json
  const historyPath = path.join(site, 'history.json');
  try {
    const history = JSON.parse(fs.readFileSync(historyPath, 'utf8'));
    const stampOf = (run) => (run.reportPath ?? '').split('/')[1];
    history.runs = (history.runs ?? []).filter((r) => !removed.has(stampOf(r)));
    fs.writeFileSync(historyPath, JSON.stringify(history, null, 2));
  } catch (e) {
    console.warn(`  ! could not update ${historyPath}: ${e.message}`);
  }

  // index.html — drop the table rows of removed runs and fix the counter
  const indexPath = path.join(site, 'index.html');
  if (fs.existsSync(indexPath) && removed.size > 0) {
    let html = fs.readFileSync(indexPath, 'utf8');
    html = html.replace(
      /\s*<tr[^>]*>(?:(?!<\/tr>)[\s\S])*?href="reports\/([^"/]+)\/index\.html"[\s\S]*?<\/tr>/g,
      (row, stamp) => (removed.has(stamp) ? '' : row),
    );
    const kept = stamps.length - removed.size;
    html = html.replace(/(<div class="stat-val">)\d+(<\/div>\s*<div class="stat-lbl">Total Runs)/, `$1${kept}$2`);
    fs.writeFileSync(indexPath, html);
  }

  totalRemoved += removed.size;
  console.log(`${site}: kept ${stamps.length - removed.size} report(s), removed ${removed.size} older than ${maxAgeDays} day(s)`);
}
console.log(`Pruned ${totalRemoved} report(s) in total.`);
