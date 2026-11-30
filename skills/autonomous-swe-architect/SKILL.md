---
name: autonomous-swe-architect
description: Spec-driven autonomous software engineering, AST knowledge-graph navigation, context-window efficiency, TDD, and subagent orchestration powered by superpowers, ECC, spec-kit, graphify, codegraph, serena, context-mode, and beads.
---

# Autonomous SWE Architect

Execute complex software engineering tasks with high precision, minimal context bloat, and verifiable test discipline.

## Phase 1: Codebase Intelligence (Before Editing)

1. **Map Architecture Without Context Pollution**:
   - Prefer AST/LSP symbol tools (**`oraios/serena`**, **`colbymchenry/codegraph`**, **`Graphify-Labs/graphify`**) over blindly reading huge files.
   - Keep noisy CLI/test outputs sandboxed and indexed via **`mksglu/context-mode`** or bounded pipes (`| tail -n 100`).
2. **Fetch Live Framework Docs**:
   - Query **`upstash/context7`** MCP before writing code against fast-moving APIs (Next.js, React, Tailwind, Drizzle, GCP SDKs) to avoid deprecated methods.

## Phase 2: Spec-Driven Execution (`github/spec-kit` + `obra/superpowers` + `gsd-build/get-shit-done`)

For multi-file changes:
1. Write a concise **implementation spec**: goal, non-goals, affected modules, edge cases, and exact verification commands.
2. Track multi-step tasks and dependencies persistently (compatible with **`gastownhall/beads`**).
3. Follow **Red -> Green -> Refactor**:
   - Write or reproduce the failing test first.
   - Implement the minimal clean change.
   - Re-run tests + static analysis (`biome` / `ruff` / `tsc --noEmit`).

## Phase 3: Antigravity-Native Performance (`INK-Q/agy-fast` + `wshobson/agents`)

- Batch independent read-only commands and file inspections in parallel.
- Delegate broad codebase exploration or independent workstreams to specialized subagents.
- Never silently swallow errors, disable tests, or bypass typechecks (`@ts-ignore` / `any`) to make a build green.
