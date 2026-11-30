---
name: n8n-nod
description: Setup, self-hosting, and custom connector builder skill for n8n-io/nod — the open-source personal agent with its own computer by n8n (chases invoices, preps calls, cancels trials, connects Gmail/Calendar/Slack/Notion/Telegram/WhatsApp with human-in-the-loop approvals).
---

# n8n Nod (`n8n-io/nod`)

Open-source personal agent with its own computer and browser by n8n.

## 1. Install or Self-Host
- **Desktop Installer:** Download from `https://github.com/n8n-io/nod/releases/latest` (macOS Apple Silicon/Intel, Windows 11, Linux x64).
- **From Source / Self-Host (Node.js >= 24.21 + pnpm + Docker):**
  ```bash
  git clone https://github.com/n8n-io/nod.git
  cd nod
  corepack enable
  pnpm start
  ```

## 2. Build Custom Connectors (`create-nod-app`)
Inside a cloned `n8n-io/nod` repository:
1. Scaffold an MCP, HTTP API, or non-interactive CLI connector:
   ```bash
   pnpm create:app <app-id> --type <mcp|http|cli> --auth <method>
   ```
2. Complete `plugin.json`, `io.n8n.nod/app.json`, and synthetic read fixture `io.n8n.nod/contract.json`.
3. Validate with `pnpm check:apps` and integration tests using synthetic data only (never live credentials or real recipients).
