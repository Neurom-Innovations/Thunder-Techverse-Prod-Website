import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const siteRoot = path.resolve(process.argv[2] ?? fileURLToPath(new URL('..', import.meta.url)));
const origin = 'https://site.invalid';
const htmlPath = path.join(siteRoot, 'index.html');
const html = await readFile(htmlPath, 'utf8');
const ids = new Set([...html.matchAll(/\sid\s*=\s*(["'])(.*?)\1/gi)].map((match) => match[2]));

async function checkLocalReference(reference, baseUrl) {
  const url = new URL(reference, baseUrl);
  if (url.origin !== origin) return;

  let pathname = decodeURIComponent(url.pathname);
  if (pathname === '/') pathname = '/index.html';

  const filePath = path.resolve(siteRoot, `.${pathname}`);
  const relativePath = path.relative(siteRoot, filePath);
  if (relativePath === '..' || relativePath.startsWith(`..${path.sep}`) || path.isAbsolute(relativePath)) {
    throw new Error(`Local reference escapes the site directory: ${reference}`);
  }

  try {
    await access(filePath);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    throw new Error(`Missing local file referenced by the site: ${reference}`);
  }

  return url;
}

const htmlUrl = new URL('/index.html', origin);
const references = [...html.matchAll(/\s(?:href|src)\s*=\s*(["'])(.*?)\1/gi)];
for (const [, , reference] of references) {
  await checkLocalReference(reference, htmlUrl);
}

for (const [tag] of html.matchAll(/<a\b[^>]*>/gi)) {
  const href = tag.match(/\shref\s*=\s*(["'])(.*?)\1/i);
  if (!href) continue;

  const url = await checkLocalReference(href[2], htmlUrl);
  if (url?.pathname === '/index.html' && url.hash && !ids.has(decodeURIComponent(url.hash.slice(1)))) {
    throw new Error(`Missing page target referenced by link: ${href[2]}`);
  }
}

const stylesheetPath = path.join(siteRoot, 'css', 'styles.css');
const stylesheet = await readFile(stylesheetPath, 'utf8');
const stylesheetUrl = new URL('/css/styles.css', origin);
for (const [, , reference] of stylesheet.matchAll(/url\(\s*(["']?)(.*?)\1\s*\)/gi)) {
  await checkLocalReference(reference, stylesheetUrl);
}

console.log('Site files, local references, and page links are valid.');
