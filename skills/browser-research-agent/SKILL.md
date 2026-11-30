---
name: browser-research-agent
description: Headless browser interaction, live DOM/network/console debugging, structured web scraping, and live technical documentation retrieval using Chrome DevTools MCP, Playwright MCP, agent-browser, Firecrawl, Crawl4AI, Stagehand, Apify, Context7, and Exa.
---

# Browser Interaction & Web Scraping Agent

Equip Google Antigravity with deterministic browser control, live visual debugging, and clean structured web extraction.

## Tool Selection Matrix

| Task | Best Tool | Why |
| --- | --- | --- |
| Inspect live console errors, network XHR, Core Web Vitals, DOM styles | **`ChromeDevTools/chrome-devtools-mcp`** | Direct CDP access to console, network waterfall, performance trace & computed styles |
| Accessibility-tree driven UI clicking, form fills & visual verification | **`microsoft/playwright-mcp`** | Deterministic accessibility snapshots — fewer hallucinations than raw pixel guessing |
| Ultra-fast terminal-first headless browsing in scripts | **`vercel-labs/agent-browser`** | Lightweight CLI built specifically for coding agents |
| Crawl docs or convert web pages to clean LLM Markdown/JSON | **`firecrawl/firecrawl-mcp-server`** / **`unclecode/crawl4ai`** | Strips boilerplate nav/ads; Crawl4AI runs 100% locally & free |
| Multi-step autonomous browser flows on dynamic SPAs | **`browser-use/browser-use`** / **`browserbase/stagehand`** | Self-healing DOM selectors and natural-language actions |
| Structured social/e-commerce/maps extraction at scale | **`apify/apify-mcp-server`** | Thousands of pre-built maintained scrapers |
| Up-to-date library API documentation | **`upstash/context7`** | Exact versioned code snippets without stale training data |
| Deep technical web search & competitor research | **`exa-labs/exa-mcp-server`** | Neural semantic search returning clean page text |

## Operational Guardrails

1. **Respect Rate Limits & Access Boundaries**: Never bypass CAPTCHAs, paywalls, or anti-bot gates; stop and escalate to the user when a target requires manual login or verification.
2. **Verify UI Changes Visually**: After starting a local dev server, open the rendered route with Playwright/Chrome DevTools MCP, assert zero `console.error` / failed `5xx` network requests, and inspect desktop + mobile screenshots.
3. **Structured Output Over Raw HTML**: Extract directly to clean Markdown or validated JSON schemas so raw HTML never floods the context window.
