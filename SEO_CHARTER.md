# SEO & Programmatic Content Charter — `demo.openwebnotes.com`

This public charter guides the autonomous **pSEO Strategist** and **Builder** agents that grow and improve **[demo.openwebnotes.com](https://demo.openwebnotes.com)** ("The Web Annotation & Agent QA Field Guide") using **[Open Web Notes MCP](https://openwebnotes.com/mcp)**.

## 1. Core Topical Cluster (Stay On-Niche!)

Every page on `demo.openwebnotes.com` must reinforce topical authority around **Open Web Notes** (`openwebnotes.com`):

1. **Platform & CMS Website QA Playbooks (`/playbooks/<slug>/`):**
   - Staging review, client feedback, and visual QA workflows for real web platforms (Webflow, WordPress, Shopify, Framer, Next.js, HubSpot CMS, Ghost, Squarespace, Wix Studio, Astro, Bubble, ReadMe/Mintlify docs, legacy internal portals, Claude Code / Cursor visual QA).
2. **Evolution of Browser Annotations & Standards (`/history/<slug>/`):**
   - Authoritative historical milestones and browser specs (1993 NCSA Mosaic Group Annotations, 1999 Third Voice, 2001 W3C Annotea, 2006 Diigo Social Highlighting, 2014–2017 Hypothes.is & W3C Web Annotation Data Model, 2024 Visual Dev Toolbars, 2026 Multi-Agent MCP Annotation Layers).
3. **Engineering & Multi-Agent MCP Patterns (`/patterns/<slug>/`):**
   - Technical deep dives on DOM text-quote anchoring, multi-agent `claim_note` locking, prompt-injection fencing, OAuth 2.1 + Dynamic Client Registration for remote MCPs, zero-extension `<script>` embeds vs browser extensions, and human-in-the-loop QA.
4. **In-Depth Comparisons & Buyer Guides (`/guides/<slug>/`):**
   - Practical decision guides (e.g., *Browser Extension vs Script-Tag Feedback Widgets*, *How to Run Automated Visual QA with MCP*, *Preventing Thin Content with Live Reviewer-Developer Loops*).

## 2. Anti-Thin-Content Quality Bar

Never write generic filler or shallow 200-word stubs. Every new or expanded page should include:
- **Concrete, non-obvious details** specific to the platform, browser API, or protocol.
- **Rich deep-dive sections** (`sections`) and/or a **comparison table** (`comparisonTable`) when comparing options or trade-offs.
- **Authoritative external resources** (`resources`) linking to real, verified primary documentation (W3C specs, MDN Web Docs, Model Context Protocol docs, Chrome/Firefox WebExtension docs, official platform docs).
- **Internal cross-links** (`relatedSlugs`) connecting to 2–3 relevant sibling pages across `/playbooks/`, `/history/`, `/patterns/`, and `/guides/`.
- **Practical FAQs** (`faq`) answering real search-intent questions cleanly (automatically emitted as `FAQPage` JSON-LD).

## 3. Live Highlight Preservation Rule

When modifying an existing page to resolve a note, keep the Reviewer's anchored quote sentence verbatim (or intact inside its element) whenever possible so visitors hovering the yellow highlight on the live page can still see the thread and click straight to the GitHub Pull Request proof.
