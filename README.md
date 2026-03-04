# Open Canvas — Engineering Case Study

This is a fork of [LangChain's Open Canvas](https://github.com/langchain-ai/open-canvas), completed as a 3-hour engineering case study for Sherpa.

## What I Built

### Bug Fixes
Before writing any feature code, I found and fixed three bugs that made the app completely non-functional:
1. `middleware.ts` was redirecting all routes back to `/` in an infinite loop
2. `page.tsx` had been replaced with a tombstone "demo no longer maintained" page
3. Missing React context provider hierarchy on the main page

### Feature 1 — Shareable Links ([PR #1](../../pull/1))
- Supabase table with snapshot semantics
- POST `/api/share` and GET `/api/share/[id]` routes
- Share button in the artifact header
- Public read-only `/share/[id]` page

### Feature 2 — Multi-File Artifacts ([PR #2](../../pull/2))
- Extended TypeScript types with backward-compatible `files[]` array
- `FileTabs` component for switching between files
- Documented remaining LangGraph work needed to complete the feature

## Architecture
- Next.js 14 App Router
- LangGraph for AI agent orchestration
- Supabase for auth and storage
- TypeScript throughout

## Decisions & Tradeoffs
See [PLAN.md](./PLAN.md) for full documentation of all decisions made during the case study.
