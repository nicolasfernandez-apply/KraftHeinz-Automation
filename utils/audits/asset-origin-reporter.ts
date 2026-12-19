import type { FullResult, Reporter, TestCase, TestResult } from '@playwright/test/reporter';
import * as fs from 'fs';
import * as path from 'path';
import type { PageAuditResult } from './asset-origin-checker';
import { buildHtml, buildReport } from './asset-origin-report';

/**
 * Collects the per-URL results attached by tests/audits/asset-origin-audit.spec.ts
 * and writes the combined JSON + HTML report when the run ends. Tests without the
 * "asset-origin-url" annotation are ignored, so it is inert for every other suite.
 */
export default class AssetOriginReporter implements Reporter {
  private results: PageAuditResult[] = [];
  private forbiddenHosts: string[] = [];

  onTestEnd(test: TestCase, result: TestResult): void {
    const urlNote = test.annotations.find((a) => a.type === 'asset-origin-url');
    if (!urlNote?.description) return;
    const basesNote = test.annotations.find((a) => a.type === 'asset-origin-forbidden-hosts');
    if (basesNote?.description) this.forbiddenHosts = JSON.parse(basesNote.description);

    const attachment = result.attachments.find((a) => a.name === 'asset-origin-result' && a.body);
    if (attachment?.body) {
      this.results.push(JSON.parse(attachment.body.toString()) as PageAuditResult);
    } else {
      // Test died before attaching (e.g. timeout) — record the page as an error.
      this.results.push({
        url: urlNote.description,
        status: 'error',
        assetsChecked: 0,
        failedAssets: [],
        passedAssets: [],
        error: (result.error?.message ?? result.status).split('\n')[0],
      });
    }
  }

  onEnd(_result: FullResult): void {
    if (this.results.length === 0) return;
    const report = buildReport(this.forbiddenHosts, this.results);
    const outDir = path.resolve(process.cwd(), 'reports', 'asset-origin');
    fs.mkdirSync(outDir, { recursive: true });
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const jsonPath = path.join(outDir, `asset-origin-${stamp}.json`);
    const htmlPath = path.join(outDir, `asset-origin-${stamp}.html`);
    fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2), 'utf8');
    fs.writeFileSync(htmlPath, buildHtml(report), 'utf8');

    const s = report.summary;
    console.log('\n' + '='.repeat(72));
    console.log('ASSET ORIGIN AUDIT COMPLETE');
    console.log('='.repeat(72));
    console.log(`URLs checked : ${s.urlsChecked}  (passed ${s.passed}, failed ${s.failed}, errors ${s.errors})`);
    console.log(`Forbidden    : ${s.failedAssets}`);
    console.log(`JSON report  : ${jsonPath}`);
    console.log(`HTML report  : ${htmlPath}`);
    console.log('='.repeat(72) + '\n');
  }
}
