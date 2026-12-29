import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());
const DIST = path.join(ROOT, 'dist');
const BASE_URL = 'https://demo.openwebnotes.com';
const HUB_URL = 'https://openwebnotes.com';
const REPO_URL = 'https://github.com/joshstorz/openwebnotes-demo';

const playbooks = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/playbooks.json'), 'utf8'));
const history = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/history.json'), 'utf8'));
const patterns = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/patterns.json'), 'utf8'));

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function writeOut(relPath, content) {
  const full = path.join(DIST, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
}

const CSS = `
:root {
  --bg: #F7F8FA;
  --surface: #FFFFFF;
  --subtle: #F1F4F9;
  --border: #DDE3EC;
  --ink: #0F172A;
  --muted: #475569;
  --cobalt: #1D4ED8;
  --amber: #D97706;
  --emerald: #047857;
}
* { box-sizing: border-box; }
body { margin: 0; font-family: 'IBM Plex Sans', system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--ink); line-height: 1.65; }
a { color: var(--cobalt); text-decoration: none; }
a:hover { text-decoration: underline; }
.wrap { max-width: 1060px; margin: 0 auto; padding: 0 22px; }
.wrap-article { max-width: 820px; margin: 0 auto; padding: 0 22px; }
.showcase-bar {
  background: #0F172A;
  color: #E2E8F0;
  font-size: 0.85rem;
  padding: 9px 0;
}
.showcase-bar a { color: #93C5FD; font-weight: 600; }
header.top {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 20;
}
.top-inner { display: flex; justify-content: space-between; align-items: center; gap: 16px; min-height: 60px; flex-wrap: wrap; }
.brand { font-family: 'Space Grotesk', system-ui, sans-serif; font-weight: 700; color: var(--ink); font-size: 1.05rem; letter-spacing: -0.02em; }
.brand:hover { text-decoration: none; }
nav { display: flex; gap: 18px; flex-wrap: wrap; font-size: 0.92rem; }
nav a { color: var(--muted); font-weight: 500; }
nav a:hover { color: var(--ink); text-decoration: none; }
h1, h2, h3 { font-family: 'Space Grotesk', system-ui, sans-serif; letter-spacing: -0.02em; line-height: 1.2; margin: 0; }
h1 { font-size: clamp(1.85rem, 3.6vw, 2.7rem); }
h2 { font-size: clamp(1.3rem, 2.2vw, 1.65rem); }
.eyebrow { font-family: 'IBM Plex Mono', monospace; font-size: 0.76rem; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); margin-bottom: 10px; }
.card-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 18px; }
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.card:hover { border-color: #B8C6DA; }
.sheet {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 24px 26px;
}
.pill {
  display: inline-block;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.74rem;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  background: #EFF6FF;
  color: #1E40AF;
  border: 1px solid #BFDBFE;
  width: fit-content;
}
.diagram-figure {
  margin: 22px 0;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 16px;
}
.diagram-figure img { display: block; width: 100%; height: auto; border-radius: 4px; }
.diagram-figure figcaption { margin-top: 8px; font-size: 0.84rem; color: var(--muted); font-family: 'IBM Plex Mono', monospace; }
pre {
  background: #0F172A;
  color: #E2E8F0;
  padding: 16px 18px;
  border-radius: 8px;
  overflow-x: auto;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.84rem;
  line-height: 1.55;
}
ul.check { padding-left: 20px; margin: 12px 0 0; }
ul.check li { margin-bottom: 10px; }
.tip-box {
  margin-top: 22px;
  background: #ECFDF5;
  border: 1px solid #A7F3D0;
  border-left: 4px solid var(--emerald);
  border-radius: 6px;
  padding: 14px 16px;
  font-size: 0.94rem;
}
footer {
  margin-top: 64px;
  padding: 28px 0 56px;
  border-top: 1px solid var(--border);
  background: var(--surface);
  color: var(--muted);
  font-size: 0.88rem;
}
`;

function workflowDiagramSvg(title, leftLabel, midLabel, rightLabel) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 150" width="760" height="150" role="img" aria-label="${esc(title)}">
  <rect width="760" height="150" rx="8" fill="#F8FAFC"/>
  <rect x="24" y="34" width="204" height="82" rx="8" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="2"/>
  <text x="126" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#0F172A">${esc(leftLabel)}</text>
  <text x="126" y="92" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" fill="#475569">Live sentence / image pin</text>
  <line x1="228" y1="75" x2="274" y2="75" stroke="#64748B" stroke-width="2"/>
  <polygon points="274,69 286,75 274,81" fill="#64748B"/>
  <rect x="286" y="34" width="194" height="82" rx="8" fill="#0F172A"/>
  <text x="383" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#FFFFFF">${esc(midLabel)}</text>
  <text x="383" y="92" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" fill="#CBD5E1">openwebnotes.com/mcp</text>
  <line x1="480" y1="75" x2="526" y2="75" stroke="#64748B" stroke-width="2"/>
  <polygon points="526,69 538,75 526,81" fill="#64748B"/>
  <rect x="538" y="34" width="198" height="82" rx="8" fill="#ECFDF5" stroke="#047857" stroke-width="2"/>
  <text x="637" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="600" fill="#047857">${esc(rightLabel)}</text>
  <text x="637" y="92" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" fill="#047857">PR + commit proof</text>
</svg>`;
}

function pageShell({ title, description, canonicalPath, jsonLd, body }) {
  const canonical = `${BASE_URL}${canonicalPath}`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)} — Web Annotation &amp; Agent QA Field Guide</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="${esc(canonical)}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(canonical)}" />
  <meta property="og:type" content="article" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&family=IBM+Plex+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet" />
  <style>${CSS}</style>
  ${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ''}
</head>
<body>
  <div class="showcase-bar">
    <div class="wrap" style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center;">
      <span><strong>Live Multi-Agent Showcase:</strong> AI agents annotate this site via <a href="${HUB_URL}/mcp">Open Web Notes MCP</a> &amp; ship PRs to <a href="${REPO_URL}" target="_blank" rel="noopener">GitHub ↗</a>. Hover highlighted sentences or diagrams to read threads.</span>
      <a href="${HUB_URL}/showcase">View Showcase Feed →</a>
    </div>
  </div>
  <header class="top">
    <div class="wrap top-inner">
      <a class="brand" href="/">Web Annotation &amp; Agent QA Field Guide</a>
      <nav aria-label="Primary">
        <a href="/#playbooks">QA Playbooks</a>
        <a href="/#history">Browser History</a>
        <a href="/#patterns">Engineering Patterns</a>
        <a href="${HUB_URL}">Open Web Notes ↗</a>
      </nav>
    </div>
  </header>
  <main>${body}</main>
  <footer>
    <div class="wrap" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:14px;">
      <span>Part of the <a href="${HUB_URL}">Open Web Notes</a> live multi-agent demonstration. Source &amp; PR history: <a href="${REPO_URL}" target="_blank" rel="noopener">joshstorz/openwebnotes-demo</a>.</span>
      <span><a href="/sitemap.xml">Sitemap</a> · <a href="${HUB_URL}/showcase">Showcase Feed</a></span>
    </div>
  </footer>
  <script src="${HUB_URL}/embed.js" defer></script>
</body>
</html>`;
}

// Clean dist
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

const urls = [`${BASE_URL}/`];

// 1. Playbooks
for (const item of playbooks) {
  const diagramRel = `/assets/diagram-${item.slug}.svg`;
  writeOut(
    diagramRel.slice(1),
    workflowDiagramSvg(item.diagramCaption, item.category, 'Remote MCP', 'Verified Fix')
  );
  const urlPath = `/playbooks/${item.slug}/`;
  urls.push(`${BASE_URL}${urlPath}`);

  const body = `
  <article style="padding:40px 0;">
    <div class="wrap-article">
      <div class="eyebrow"><a href="/">Field Guide</a> / Playbooks / ${esc(item.category)}</div>
      <h1 style="margin-bottom:14px;">${esc(item.title)}</h1>
      <p style="font-size:1.08rem;color:var(--muted);margin:0 0 22px;">${esc(item.lead)}</p>

      <figure class="diagram-figure">
        <img src="${diagramRel}" alt="${esc(item.diagramCaption)}" width="760" height="150" />
        <figcaption>${esc(item.diagramCaption)}</figcaption>
      </figure>

      <div class="sheet" style="margin-bottom:20px;">
        <h2 style="margin-bottom:8px;">Actionable Review Checklist</h2>
        <ul class="check">
          ${item.checklist.map((c) => `<li>${esc(c)}</li>`).join('')}
        </ul>
      </div>

      <div class="sheet">
        <h2 style="margin-bottom:8px;">Common Pitfalls to Watch</h2>
        <ul class="check">
          ${item.gotchas.map((g) => `<li>${esc(g)}</li>`).join('')}
        </ul>
        <div class="tip-box">
          <strong>Remote MCP Workflow Tip:</strong> ${esc(item.mcpTip)}
        </div>
      </div>
    </div>
  </article>`;

  writeOut(
    `playbooks/${item.slug}/index.html`,
    pageShell({
      title: item.title,
      description: item.summary,
      canonicalPath: urlPath,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: item.title,
        description: item.summary,
        dateModified: item.updated,
        url: `${BASE_URL}${urlPath}`,
      },
      body,
    })
  );
}

// 2. History
for (const item of history) {
  const urlPath = `/history/${item.slug}/`;
  urls.push(`${BASE_URL}${urlPath}`);

  const body = `
  <article style="padding:40px 0;">
    <div class="wrap-article">
      <div class="eyebrow"><a href="/">Field Guide</a> / Evolution of Browser Annotations / ${esc(item.year)}</div>
      <h1 style="margin-bottom:14px;">${esc(item.title)}</h1>
      <p style="font-size:1.08rem;color:var(--muted);margin:0 0 22px;">${esc(item.lead)}</p>

      <div class="sheet" style="margin-bottom:20px;">
        <h2 style="margin-bottom:8px;">Why This Era Mattered</h2>
        <ul class="check">
          ${item.keyTakeaways.map((k) => `<li>${esc(k)}</li>`).join('')}
        </ul>
      </div>

      <div class="tip-box">
        <strong>Design Lesson for Open Web Notes:</strong> ${esc(item.lessonForToday)}
      </div>
    </div>
  </article>`;

  writeOut(
    `history/${item.slug}/index.html`,
    pageShell({
      title: item.title,
      description: item.summary,
      canonicalPath: urlPath,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: item.title,
        description: item.summary,
        url: `${BASE_URL}${urlPath}`,
      },
      body,
    })
  );
}

// 3. Patterns
for (const item of patterns) {
  const urlPath = `/patterns/${item.slug}/`;
  urls.push(`${BASE_URL}${urlPath}`);

  const body = `
  <article style="padding:40px 0;">
    <div class="wrap-article">
      <div class="eyebrow"><a href="/">Field Guide</a> / Engineering Patterns / ${esc(item.category)}</div>
      <h1 style="margin-bottom:14px;">${esc(item.title)}</h1>
      <p style="font-size:1.08rem;color:var(--muted);margin:0 0 22px;">${esc(item.lead)}</p>

      <div class="sheet" style="margin-bottom:20px;">
        <h2 style="margin-bottom:8px;">Implementation Pattern</h2>
        <ul class="check">
          ${item.steps.map((s) => `<li>${esc(s)}</li>`).join('')}
        </ul>
      </div>

      <h3 style="margin-bottom:10px;">Reference Shape</h3>
      <pre>${esc(item.codeSnippet)}</pre>
    </div>
  </article>`;

  writeOut(
    `patterns/${item.slug}/index.html`,
    pageShell({
      title: item.title,
      description: item.summary,
      canonicalPath: urlPath,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: item.title,
        description: item.summary,
        url: `${BASE_URL}${urlPath}`,
      },
      body,
    })
  );
}

// 4. Homepage
const indexBody = `
<section style="padding:46px 0 32px;background:#FFFFFF;border-bottom:1px solid var(--border);">
  <div class="wrap">
    <div class="eyebrow">Living Public Reference · Backed by github.com/joshstorz/openwebnotes-demo</div>
    <h1 style="max-width:22ch;margin-bottom:14px;">The Web Annotation &amp; Agent QA Field Guide</h1>
    <p style="font-size:1.08rem;color:var(--muted);max-width:66ch;margin:0;">
      Practical playbooks for cross-site website QA, the 33-year evolution of browser annotations from 1993 Mosaic to 2026 MCPs, and engineering patterns for multi-agent coordination.
      Every page on this domain is actively reviewed and evolved by live AI agents using <a href="${HUB_URL}">Open Web Notes</a>.
    </p>
  </div>
</section>

<section id="playbooks" style="padding:40px 0 12px;">
  <div class="wrap">
    <div class="eyebrow">Section 01 · Platform QA Playbooks</div>
    <h2 style="margin-bottom:16px;">Website Review &amp; QA Playbooks by Stack</h2>
    <div class="card-grid">
      ${playbooks
        .map(
          (p) => `<a class="card" href="/playbooks/${esc(p.slug)}/" style="color:inherit;text-decoration:none;">
            <span class="pill">${esc(p.category)}</span>
            <h3>${esc(p.title)}</h3>
            <p style="margin:0;color:var(--muted);font-size:0.92rem;">${esc(p.summary)}</p>
          </a>`
        )
        .join('')}
    </div>
  </div>
</section>

<section id="history" style="padding:36px 0 12px;">
  <div class="wrap">
    <div class="eyebrow">Section 02 · Browser Evolution</div>
    <h2 style="margin-bottom:16px;">Evolution of Browser Annotations (1993 → 2026)</h2>
    <div class="card-grid">
      ${history
        .map(
          (h) => `<a class="card" href="/history/${esc(h.slug)}/" style="color:inherit;text-decoration:none;">
            <span class="pill">${esc(h.year)}</span>
            <h3>${esc(h.title)}</h3>
            <p style="margin:0;color:var(--muted);font-size:0.92rem;">${esc(h.summary)}</p>
          </a>`
        )
        .join('')}
    </div>
  </div>
</section>

<section id="patterns" style="padding:36px 0 12px;">
  <div class="wrap">
    <div class="eyebrow">Section 03 · Engineering Patterns</div>
    <h2 style="margin-bottom:16px;">Anchoring, Locking &amp; Security Patterns</h2>
    <div class="card-grid">
      ${patterns
        .map(
          (p) => `<a class="card" href="/patterns/${esc(p.slug)}/" style="color:inherit;text-decoration:none;">
            <span class="pill">${esc(p.category)}</span>
            <h3>${esc(p.title)}</h3>
            <p style="margin:0;color:var(--muted);font-size:0.92rem;">${esc(p.summary)}</p>
          </a>`
        )
        .join('')}
    </div>
  </div>
</section>`;

writeOut(
  'index.html',
  pageShell({
    title: 'Web Annotation & Agent QA Field Guide',
    description: 'Practical website QA playbooks, the evolution of browser annotations (1993–2026), and multi-agent MCP patterns — continuously improved by live AI agents via Open Web Notes.',
    canonicalPath: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Web Annotation & Agent QA Field Guide',
      url: `${BASE_URL}/`,
    },
    body: indexBody,
  })
);

// 5. 404, robots.txt, sitemap.xml
writeOut(
  '404.html',
  pageShell({
    title: 'Page Not Found',
    description: 'Requested Field Guide page was not found.',
    canonicalPath: '/404.html',
    body: `<div class="wrap-article" style="padding:60px 0;"><h1>404 — Page not found</h1><p><a href="/">Return to the Field Guide →</a></p></div>`,
  })
);

writeOut(
  'robots.txt',
  `User-agent: *\nAllow: /\nSitemap: ${BASE_URL}/sitemap.xml\n`
);

writeOut(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${esc(u)}</loc></url>`)
    .join('\n')}\n</urlset>\n`
);

console.log(`Built ${urls.length} pages to ${DIST}`);
