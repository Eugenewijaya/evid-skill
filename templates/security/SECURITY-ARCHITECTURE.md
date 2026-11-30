# SECURITY-ARCHITECTURE.md

> **Project:** `<PROJECT_NAME>` | **Version:** `1.0` | **Last Updated:** `<YYYY-MM-DD>`

## 1. Layered Security Architecture

```mermaid
flowchart TB
    U[User] --> FE[Frontend + CSP]
    FE --> EDGE[Edge: TLS / Rate Limiter / Headers]
    EDGE --> AUTHN[Authentication Service]
    AUTHN --> API[API Backend + Schema Validation]
    API --> AUTHZ[Authorization / RBAC / Ownership]
    AUTHZ --> DB[(Encrypted DB & Private Storage)]
    API --> AI[AI Orchestrator + Scoped Tools]
    AI --> DB
    API -.-> KMS[Secret Manager / KMS]
```

## 2. Security Controls by Layer
- **Frontend:** Strict CSP, DOMPurify for rich HTML, `HttpOnly`/`Secure`/`SameSite` cookies over `localStorage`, zero private keys in client bundle.
- **Authentication:** Short-lived sessions, refresh token rotation, immediate revocation on logout/password reset.
- **Authorization:** Centralized middleware + resource ownership / PostgreSQL RLS; isolated MFA-gated admin routes.
- **API:** Schema validation before business logic, strict CORS allowlist, `X-Content-Type-Options: nosniff`, `HSTS`, idempotency keys on mutations.
- **Database & Storage:** Parameterized queries/ORM, TLS + encryption at rest, separate runtime vs migration credentials, private storage buckets.
- **Secrets:** `.env.local` (gitignored) locally; managed Secret Manager in production.
- **AI / LLM:** System prompt isolated from untrusted data, server-side tool permission re-checks, approval gates for destructive/external actions, PII redaction.
- **Monitoring & Deployment:** Structured JSON logs auto-redacting `authorization`/`cookie`/`password`/`api_key`, non-root containers, CI security gates, isolated staging/prod IAM.
