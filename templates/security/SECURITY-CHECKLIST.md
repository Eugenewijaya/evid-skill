# SECURITY-CHECKLIST.md — Pre-Launch Security Gate

> **Project:** `<PROJECT_NAME>` | **Release Date:** `<YYYY-MM-DD>` | **Reviewer:** `<REVIEWER>`

## 1. Authentication
- [ ] HTTPS enforced, brute-force rate limiting active, generic auth errors
- [ ] Passwords hashed with Argon2id or bcrypt (cost >= 12)
- [ ] `HttpOnly`, `Secure`, `SameSite` cookies (or short-lived tokens with rotation & revocation)
- [ ] Single-use, short-lived (<= 15 min) password reset tokens

## 2. Authorization
- [ ] Server-side auth & permission checks on every protected route/action
- [ ] Role-based access control (RBAC) with default-deny fallback
- [ ] Object ownership / tenant ID verified on every read, update, delete (IDOR check)
- [ ] Admin routes gated by role + MFA & audit logging

## 3. Database & Storage
- [ ] Least-privilege runtime DB role (not superuser/admin)
- [ ] 100% ORM or parameterized queries (zero string-concatenated SQL)
- [ ] TLS in transit & AES-256 encryption at rest enabled
- [ ] Object storage buckets private by default; signed URLs for private files

## 4. Secrets & Configuration
- [ ] Zero exposed API keys in git history, source code, or client bundle (`NEXT_PUBLIC_*` / `VITE_*`)
- [ ] Production secrets stored in managed Secret Manager / encrypted env
- [ ] `.env`, `.env.local`, `*.pem`, `*.key` verified in `.gitignore`
- [ ] Credential rotation steps documented

## 5. API Security
- [ ] Strict schema validation (Zod/Pydantic) on all endpoints & webhooks
- [ ] Rate limiting active on auth, write, and expensive/AI endpoints
- [ ] Strict CORS origin allowlist + CSP, HSTS, `X-Content-Type-Options: nosniff`
- [ ] Production error responses sanitized (no stack traces or internal SQL errors)

## 6. AI / LLM Security *(if applicable)*
- [ ] Prompt injection defense: untrusted inputs/docs isolated from system instructions
- [ ] Tool calls allowlisted, server-side permission-checked, approval-gated for external/destructive ops
- [ ] Secrets/PII redacted from prompts; model output sanitized before rendering

## 7. Testing & Readiness
- [ ] SAST (Semgrep/linter) & secret scan clean of Critical/High findings
- [ ] Dependency audit (`npm audit` / `pip-audit`) clean of Critical/High CVEs
- [ ] Automated negative tests cover unauthenticated access & cross-user IDOR rejection
- [ ] Audit logs active with sensitive-field redaction & error alerting configured

---
**Launch Gate:** `[ ] APPROVED` / `[ ] BLOCKED (resolve all Critical/High items first)`
