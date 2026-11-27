/**
 * Monthly site-performance check.
 *
 *   npm run site-report                 → audits https://www.wondersfromghana.com/
 *   npm run site-report -- <url>        → audits another URL (e.g. a local preview)
 *
 * Runs Google Lighthouse (mobile + desktop) in a throwaway headless Chrome
 * profile and appends one row per device to reports/site-performance-log.csv,
 * so every monthly report can quote the same measures side by side.
 * Full JSON results are kept in reports/lighthouse/ for reference.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const url = process.argv[2] || 'https://www.wondersfromghana.com/';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const isWin = process.platform === 'win32';
// npx is a .cmd on Windows, which Node only runs through the shell — so any
// argument with a space (the project path has several) must be quoted.
const arg = (s) => (isWin && /\s/.test(s) ? `"${s}"` : s);
const reportsDir = path.join(root, 'reports');
const jsonDir = path.join(reportsDir, 'lighthouse');
const logFile = path.join(reportsDir, 'site-performance-log.csv');
const HEADER = 'date,url,device,performance,accessibility,best_practices,seo,fcp_s,lcp_s,tbt_ms,cls,page_kb\n';

fs.mkdirSync(jsonDir, { recursive: true });
if (!fs.existsSync(logFile)) fs.writeFileSync(logFile, HEADER);

// Use the installed Chrome unless CHROME_PATH is already set.
const env = { ...process.env };
if (!env.CHROME_PATH) {
  const candidates = [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  ];
  const found = candidates.find((p) => fs.existsSync(p));
  if (found) env.CHROME_PATH = found;
}

const today = new Date().toISOString().slice(0, 10);
const npx = isWin ? 'npx.cmd' : 'npx';

for (const device of ['mobile', 'desktop']) {
  const out = path.join(jsonDir, `${today}-${device}.json`);
  console.log(`Auditing ${url} (${device})…`);
  execFileSync(
    npx,
    [
      '-y', 'lighthouse@12', arg(url), '--quiet',
      ...(device === 'desktop' ? ['--preset=desktop'] : []),
      arg('--chrome-flags=--headless=new --no-first-run'),
      '--only-categories=performance,accessibility,best-practices,seo',
      '--output=json', arg(`--output-path=${out}`),
    ],
    { env, stdio: 'inherit', shell: isWin }
  );

  const r = JSON.parse(fs.readFileSync(out, 'utf8'));
  const score = (k) => Math.round((r.categories[k]?.score ?? 0) * 100);
  const num = (k) => r.audits[k]?.numericValue ?? 0;
  const row = [
    today,
    url,
    device,
    score('performance'),
    score('accessibility'),
    score('best-practices'),
    score('seo'),
    (num('first-contentful-paint') / 1000).toFixed(1),
    (num('largest-contentful-paint') / 1000).toFixed(1),
    Math.round(num('total-blocking-time')),
    num('cumulative-layout-shift').toFixed(3),
    Math.round(num('total-byte-weight') / 1024),
  ];
  fs.appendFileSync(logFile, row.join(',') + '\n');
  console.log(
    `  ${device}: performance ${row[3]} · accessibility ${row[4]} · best practices ${row[5]} · SEO ${row[6]} · LCP ${row[8]} s`
  );
}

console.log(`\nLogged to ${path.relative(root, logFile)}`);
