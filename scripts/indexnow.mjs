// Run after the production deployment is live. Optional arguments are changed page paths.
import { readFile, readdir } from 'node:fs/promises';
import { pages, SITE_URL } from '../src/pages.js';
const files = (await readdir('public')).filter(name => /^[a-f0-9]{32}\.txt$/.test(name));
if (files.length !== 1) throw new Error('Expected one IndexNow ownership file.');
const key = (await readFile(`public/${files[0]}`, 'utf8')).trim();
const keyLocation = `${SITE_URL}/${files[0]}`;
const response = await fetch(keyLocation, { signal: AbortSignal.timeout(30000) });
if (!response.ok || (await response.text()).trim() !== key) throw new Error('Production ownership file is not ready; no URLs submitted.');
const paths = process.argv.slice(2);
const selected = paths.length ? paths : pages.map(page => page.path);
if (selected.some(path => !pages.some(page => page.path === path))) throw new Error('Only canonical site page paths are accepted.');
const urlList = [...new Set(selected.map(path => SITE_URL + path))];
const result = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE_URL).hostname, key, keyLocation, urlList }),
  signal: AbortSignal.timeout(30000),
});
console.log(JSON.stringify({ status: result.status, urls: urlList.length, result: result.status === 200 ? 'received' : result.status === 202 ? 'received; key validation pending' : await result.text() }));
if (![200, 202].includes(result.status)) process.exitCode = 1;
