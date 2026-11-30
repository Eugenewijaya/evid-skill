---
name: deploy-vercel-gcp
description: Automated testing, live error triage, and zero-downtime cloud deployment to Vercel and Google Cloud Platform (Cloud Run, GKE, Cloud SQL, Firebase, Terraform) using Playwright, Vitest, Next DevTools MCP, Sentry, Vercel CLI, gcloud-mcp, cloud-run-mcp, gke-mcp, and mcp-toolbox.
---

# Automated Debugging, Testing & Vercel / GCP Cloud Deploy

Ship verified code autonomously from local commit to live preview and production on **Vercel** and **Google Cloud Platform (GCP)**.

## Stage 1: Automated Debugging & Verification Gate

Before any deployment, pass all 4 layers:

1. **Unit & Integration Tests**:
   ```bash
   npx vitest run --reporter=verbose
   ```
2. **Live Next.js / Runtime Diagnostics**:
   - Inspect route compilation, hydration errors, and server logs via **`vercel/next-devtools-mcp`**.
3. **End-to-End Browser Verification**:
   ```bash
   npx playwright test --reporter=list
   ```
   - Inspect failing traces with Playwright trace artifacts and **`ChromeDevTools/chrome-devtools-mcp`**.
4. **Production Error Triage**:
   - Query live stack traces, breadcrumbs, and affected releases through **`getsentry/toolkit`** MCP before patching production regressions.

## Stage 2: Automated Deployment to Vercel

Apply **`vercel-labs/agent-skills`** (React/Next.js performance & bundle checks), then deploy preview -> verify -> promote:

```bash
# 1. Verify production build locally
npm run build

# 2. Deploy preview environment & capture URL
vercel deploy --yes

# 3. Smoke-test preview URL (Playwright / curl health check)
# 4. Promote to production only after preview checks pass
vercel deploy --prod --yes
```

## Stage 3: Automated Deployment to Google Cloud Platform (GCP)

Use official Google MCP servers and CLIs:

1. **Serverless Containers — Cloud Run (`GoogleCloudPlatform/cloud-run-mcp` + `googleapis/gcloud-mcp`)**:
   ```bash
   gcloud run deploy <SERVICE_NAME> \
     --source . \
     --region asia-southeast2 \
     --allow-unauthenticated
   ```
   *(Use `asia-southeast2` Jakarta or `asia-southeast1` Singapore for low latency in Indonesia/SEA unless otherwise specified.)*
2. **Managed Kubernetes — GKE (`GoogleCloudPlatform/gke-mcp`)**:
   - Inspect pod logs, rollout status, and events via `gke-mcp` before and after `kubectl rollout status`.
3. **Databases — Cloud SQL / AlloyDB / BigQuery (`googleapis/mcp-toolbox`)**:
   - Query schema and verify migrations through `mcp-toolbox` with read-only checks first.
4. **Firebase / App Hosting (`firebase/firebase-tools`)**:
   - Test locally with `firebase emulators:start` before `firebase deploy --only hosting,functions`.
5. **Infrastructure as Code (`hashicorp/terraform-mcp-server`)**:
   - Always run `terraform fmt -check && terraform validate && terraform plan` before `terraform apply`.

## Rollback & Safety Rules

- Never commit `.env`, service account JSON keys, or tokens. Inject secrets via **Vercel Env** or **GCP Secret Manager**.
- Always verify `/api/health` (HTTP 200) post-deploy; if unhealthy, immediately roll back (`vercel rollback` or `gcloud run services update-traffic --to-revisions=<PREV>=100`).
