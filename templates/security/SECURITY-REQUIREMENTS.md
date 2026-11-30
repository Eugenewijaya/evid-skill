# SECURITY-REQUIREMENTS.md

> **Project:** `<PROJECT_NAME>` | **Version:** `1.0` | **Last Updated:** `<YYYY-MM-DD>`

## 1. Security Objectives
- Protect user accounts, PII, and application assets from unauthorized access, tampering, or leakage.
- Enforce defense-in-depth across frontend, API, database, secrets, AI/LLM workflows, and deployment infrastructure.

## 2. Core Requirements
- **Authentication:** Argon2id/bcrypt (cost >= 12), MFA for admin accounts, `HttpOnly` + `Secure` + `SameSite` cookies (or short-lived JWT + refresh rotation), brute-force rate limiting, single-use <= 15-min password reset tokens.
- **Authorization:** Server-side auth & RBAC checks on every protected route, object-level ownership checks (IDOR prevention), default-deny policy.
- **API Security:** HTTPS/TLS 1.2+ with HSTS, per-IP & per-user rate limits, strict CORS allowlist, payload size caps, sanitized production error responses.
- **Input Validation:** Strict schema validation (Zod/Pydantic) on all inputs, parameterized queries, output encoding/CSP, MIME + magic-byte upload checks.
- **Database Security:** ORM/parameterized queries only, TLS in transit + AES-256 at rest, least-privilege runtime DB role separated from migration role.
- **Secrets Management:** Zero hardcoded keys in git or client bundles (`NEXT_PUBLIC_*` / `VITE_*`), managed Secret Manager in production, documented rotation.
- **AI / LLM Security:** System vs untrusted data separation (prompt injection defense), allowlisted tools with server-side permission checks & human approval for destructive/external actions, PII redaction, per-user token/cost caps.
- **Monitoring & Testing:** Structured audit logs (auto-redacting secrets/PII), alerting on 401/403/5xx spikes, SAST + secret scan + dependency audit + negative auth/IDOR tests in CI.

## 3. Requirement Priority Matrix

| ID | Requirement | Priority | Verification | Status |
|---|---|---|---|---|
| SEC-01 | Server-side Auth & IDOR checks on all private routes | Critical | Integration tests | Pending |
| SEC-02 | Zero hardcoded secrets in repo/client bundle | Critical | Secret scan | Pending |
| SEC-03 | Strict input schema validation on all endpoints | High | Unit/API tests | Pending |
| SEC-04 | Rate limiting on auth & expensive/AI endpoints | High | Abuse test | Pending |
| SEC-05 | Parameterized DB queries & least-privilege DB role | Critical | SAST + DB audit | Pending |
| SEC-06 | AI prompt injection & tool boundary controls | High | Red-team prompts | Pending |
| SEC-07 | Security headers (CSP, HSTS, nosniff) | Medium | Header audit | Pending |
| SEC-08 | Dependency & SAST scan clean of Critical/High CVEs | High | CI pipeline | Pending |
