import { PageAuditResult } from './asset-origin-checker';

export interface AssetOriginReport {
  generatedAt: string;
  forbiddenHosts: string[];
  summary: { urlsChecked: number; passed: number; failed: number; errors: number; failedAssets: number };
  urlsChecked: { url: string; status: PageAuditResult['status']; assetsChecked: number; passedAssets: PageAuditResult['passedAssets'] }[];
  failedUrls: { url: string; failedAssets: PageAuditResult['failedAssets'] }[];
  errorUrls: { url: string; error: string }[];
}

export function buildReport(forbiddenHosts: string[], results: PageAuditResult[]): AssetOriginReport {
  const sorted = [...results].sort((a, b) => a.url.localeCompare(b.url));
  const failed = sorted.filter((r) => r.status === 'failed');
  return {
    generatedAt: new Date().toISOString(),
    forbiddenHosts,
    summary: {
      urlsChecked: sorted.length,
      passed: sorted.filter((r) => r.status === 'passed').length,
      failed: failed.length,
      errors: sorted.filter((r) => r.status === 'error').length,
      failedAssets: failed.reduce((n, r) => n + r.failedAssets.length, 0),
    },
    urlsChecked: sorted.map((r) => ({ url: r.url, status: r.status, assetsChecked: r.assetsChecked, passedAssets: r.passedAssets })),
    failedUrls: failed.map((r) => ({ url: r.url, failedAssets: r.failedAssets })),
    errorUrls: sorted.filter((r) => r.status === 'error').map((r) => ({ url: r.url, error: r.error ?? '' })),
  };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function buildHtml(report: AssetOriginReport): string {
  const s = report.summary;
  const failedBlocks = report.failedUrls
    .map(
      (f) => `<details open><summary><a href="${esc(f.url)}">${esc(f.url)}</a> — ${f.failedAssets.length} forbidden asset(s)</summary>
<table><tr><th>Asset URL</th><th>Type</th><th>Found in</th></tr>
${f.failedAssets
  .map((a) => `<tr><td class="u">${esc(a.url)}</td><td>${a.kind}</td><td>${esc(a.sources.join(', '))}</td></tr>`)
  .join('\n')}
</table></details>`,
    )
    .join('\n');
  const errorRows = report.errorUrls.map((e) => `<tr><td class="u">${esc(e.url)}</td><td>${esc(e.error)}</td></tr>`).join('\n');
  const allRows = report.urlsChecked
    .map((u) => `<tr class="${u.status}"><td class="u">${esc(u.url)}</td><td>${u.status}</td><td>${u.assetsChecked}</td></tr>`)
    .join('\n');

  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Asset Origin Audit</title>
<style>
body{font:14px/1.5 system-ui,sans-serif;margin:24px;color:#1a1a1a}
table{border-collapse:collapse;width:100%;margin:8px 0 16px}
th,td{border:1px solid #ddd;padding:4px 8px;text-align:left;vertical-align:top}
th{background:#f4f4f4}.u{word-break:break-all;font-family:monospace;font-size:12px}
tr.failed td:nth-child(2){color:#b00020;font-weight:600}tr.error td:nth-child(2){color:#b36b00;font-weight:600}tr.passed td:nth-child(2){color:#1b7f3b}
details{border:1px solid #e0b4b4;background:#fff8f8;padding:8px 12px;margin:8px 0}summary{cursor:pointer;font-weight:600}
</style></head><body>
<h1>Asset Origin Audit</h1>
<p>Generated ${esc(report.generatedAt)}<br>Forbidden hosts: ${report.forbiddenHosts.map((b) => `<code>${esc(b)}</code>`).join(', ')}</p>
<p><b>${s.urlsChecked}</b> URLs checked — <b>${s.passed}</b> passed, <b>${s.failed}</b> failed (${s.failedAssets} forbidden assets), <b>${s.errors}</b> errors</p>
<h2>Failed URLs</h2>${failedBlocks || '<p>None 🎉</p>'}
${errorRows ? `<h2>Pages that could not be checked</h2><table><tr><th>URL</th><th>Error</th></tr>${errorRows}</table>` : ''}
<h2>All URLs checked</h2><table><tr><th>URL</th><th>Status</th><th>Assets checked</th></tr>${allRows}</table>
</body></html>`;
}
