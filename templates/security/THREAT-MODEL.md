# THREAT-MODEL.md — Application Security Risk Assessment

> **Project:** `<PROJECT_NAME>` | **Version:** `1.0` | **Last Updated:** `<YYYY-MM-DD>`

## 1. Threat Model Overview

```mermaid
flowchart LR
    U[User / Browser] -->|HTTPS| FE[Frontend UI]
    FE -->|Auth Token + JSON| API[API Backend]
    API -->|AuthN / AuthZ| DB[(Database & Storage)]
    API -->|Sanitized Prompt| AI[AI / LLM Agent]
    AI -->|Allowlisted Tools| TOOLS[Tools / External APIs]
    TOOLS -->|Scoped Read/Write| DB
```

## 2. Assets, Trust Boundaries & Entry Points
- **Assets:** Credentials, session/refresh tokens, user PII, cloud/LLM/payment API keys, admin state.
- **Trust Boundaries:** Browser ↔ API Backend; Untrusted Web/Docs/Webhooks ↔ AI Agent; User ↔ Admin.
- **Entry Points:** Auth endpoints, REST/GraphQL/RPC routes, file uploads, webhooks, AI prompt inputs.

## 3. Threat & Risk Assessment Matrix

| Threat | Attack Vector | Impact | Risk | Mitigation |
|---|---|---|---|---|
| **Broken Access Control (IDOR)** | Tampering resource IDs to read/modify another user's data | High | **CRITICAL** | Server-side auth middleware + explicit owner/tenant check in every query |
| **API Abuse & Brute Force** | Credential stuffing or spamming expensive/AI endpoints | High | **CRITICAL** | Per-IP & per-user rate limiting, backoff, daily token quotas |
| **Secrets & Data Leakage** | Keys committed to git, `NEXT_PUBLIC_*`/`VITE_*` leaks, public buckets | High | **CRITICAL** | Secret Manager, secret scanning, private buckets + signed URLs |
| **Prompt Injection (AI/LLM)** | Untrusted input/docs hijacking tool calls or leaking data | Med–High | **HIGH** | Strict instruction/data separation, allowlisted tools, approval gates |
| **Injection (SQLi/XSS/SSRF)** | Unvalidated input in DB queries, raw HTML, or server `fetch` | High | **HIGH** | Parameterized queries/ORM, strict schema validation, CSP, URL allowlists |
| **Session Hijacking / CSRF** | Stolen JWT in `localStorage` or forged cross-site requests | High | **HIGH** | `HttpOnly` + `Secure` + `SameSite` cookies, short TTL + rotation |
| **Supply Chain / Vulnerable Deps** | Compromised or outdated packages | Med–High | **MEDIUM** | Lockfiles, automated `npm audit`/`pip-audit`, minimal dependencies |
