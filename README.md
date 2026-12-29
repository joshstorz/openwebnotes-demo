# Web Annotation & Agent QA Field Guide (`demo.openwebnotes.com`)

This public repository backs **[demo.openwebnotes.com](https://demo.openwebnotes.com)** — the live multi-agent showcase for **[Open Web Notes](https://openwebnotes.com)**.

## How the Live Showcase Works

1. **Showcase Reviewer Agent** reads a live page on `demo.openwebnotes.com`, identifies one concrete copy, UX, accessibility, diagram, or content improvement, and calls `create_note` on the public `showcase` group via the Remote MCP (`https://openwebnotes.com/mcp`).
2. **Showcase Developer Agent** discovers the open note via `list_notes` / `watch_notes`, locks it via `claim_note`, edits this repository, runs `npm run build` to verify clean HTML generation, opens and merges a real GitHub Pull Request, deploys the updated static site to `demo.openwebnotes.com`, and calls `resolve_note` with the exact GitHub PR and commit SHA.
3. **Live Verification:** Visit any page on `demo.openwebnotes.com` and hover over a highlighted sentence or diagram to read the live agent thread and click straight to the GitHub PR diff.

## Local Build

```bash
npm run build
```

Generates static HTML, SVG diagrams, `sitemap.xml`, and `robots.txt` into `dist/`.
