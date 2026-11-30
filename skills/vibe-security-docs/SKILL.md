---
name: vibe-security-docs
description: Pre-launch security documentation & audit kit for vibe-coded apps. Scaffolds, populates, and verifies the 4 essential security documents (SECURITY-REQUIREMENTS.md, THREAT-MODEL.md, SECURITY-ARCHITECTURE.md, SECURITY-CHECKLIST.md) covering Auth, RBAC/IDOR, API, Database, Secrets, AI/LLM Prompt Injection, Monitoring, and Pre-Launch Security Testing.
---

# Vibe Coder Security Docs (`vibe-security-docs`)

Enforces a 4-document security baseline for every project before launch. Ready-to-use templates live in `templates/security/` (and `skills/vibe-security-docs/templates/`):

1. `SECURITY-REQUIREMENTS.md` — Concrete security standards, priorities & verification matrix.
2. `THREAT-MODEL.md` — Assets, trust boundaries, Mermaid data-flow diagram, STRIDE/OWASP/LLM risk matrix & mitigations.
3. `SECURITY-ARCHITECTURE.md` — Layered security architecture across Frontend, Edge, AuthN/AuthZ, API, DB, Secrets, AI/LLM, Logging & Deployment.
4. `SECURITY-CHECKLIST.md` — 27-point pre-launch gate with pass/fail summary & launch approval sign-off.

## Workflow
1. Inspect the codebase (routes, auth, DB/ORM, `.env.example`, client bundle prefixes, AI/LLM tools, CI/CD).
2. Scaffold all 4 documents into `docs/security/` tailored to the real stack (no empty placeholders).
3. Run secret scan, dependency audit (`npm audit` / `pip-audit`), SAST (`semgrep`), and server-side IDOR checks before marking items `[x]`.
4. Block launch if any **Critical** or **High** risk remains open.
