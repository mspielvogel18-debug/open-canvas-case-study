# PLAN.md

## What I'm Building
Two features for Open Canvas: Shareable Links and Multi-File Code Artifacts.
Starting with Shareable Links because it has no LangGraph dependency, making it
a cleaner and faster first task to ship.

## Bugs I Found on Setup
When I first ran the app, it didn't work at all. I found two broken things:

1. The middleware.ts had been replaced with a broken version that redirected
every route back to "/", making the app completely inaccessible.

2. The main page.tsx had been replaced with a tombstone "demo is no longer live"
page, meaning even if routing worked, the app wouldn't load.

3. The app was also missing its context providers (GraphProvider, AssistantProvider,
ThreadProvider, UserProvider) on the main page, causing runtime errors.

I fixed all three before starting feature work.

## Shareable Links — Why This First
No LangGraph involved. It's a clean API + frontend task. I can ship a full
working feature end to end without touching the agent layer. It also delivers
real user value — right now there is zero way to share your work with anyone.

## Shareable Links — Data Model
I'm creating a shared_artifacts table in Supabase with:
- id: UUID (this becomes the public URL token)
- artifact_snapshot: JSONB (a full copy of the artifact at share time)
- created_at: timestamp
- user_id: the user who created the share

Key decision: I'm storing a snapshot, not a reference. This means if the user
keeps editing after sharing, the link still shows the original version. This is
the correct behavior — a share link should be stable.

## Shareable Links — What I'm Building
- POST /api/share — creates the snapshot row, returns the UUID
- GET /api/share/[id] — fetches the snapshot, no auth required
- A Share button in the artifact toolbar
- A public /share/[id] page that renders the artifact read-only

## Out of Scope (for now)
- Revoking links
- Link expiry
- View counts
- Password protected shares

## Multi-File Artifacts — Thinking
The current Artifact type has a single content string and language field.
For multi-file support, I plan to extend the type with a files[] array where
each file has a name, content, and language. Single-file artifacts stay unchanged
— the distinction is whether files[] is present and non-empty. This preserves
backward compatibility and version history.
