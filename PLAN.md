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
## What I Would Do Next — Multi-File Artifacts

### The LangGraph problem
Right now the agent generates a single block of code. To support multiple
files, the agent would need to know it's allowed to output more than one.
That means changing the prompt to tell the model it can respond with a
files[] array instead of a single code string.

The output parser in the graph would also need updating. Right now it takes
the model's response and writes it directly into artifact.code. For multi-file,
it would need to detect whether the model returned a files[] structure and
if so, write that into the new files[] field instead.

This is the hardest part of the feature because it touches the agent layer,
not just the frontend.

### How CodeRenderer would change
The CodeRenderer currently receives a single code string and language and
passes it to the CodeMirror editor. For multi-file artifacts, it would first
check if files[] is present. If it is, it renders the FileTabs component
above the editor, and passes the active file's code and language down to
CodeMirror. Switching tabs just updates activeFileIndex in local state.

For single-file artifacts nothing changes. The check is just:
if (artifact.files && artifact.files.length > 0) { use files } else { use code }

### Version history, no changes needed
I was worried about this but it's simpler than it looks. Each entry in
artifact.contents[] is already a complete snapshot of the artifact at that
point in time. For multi-file artifacts, each snapshot would just include
the full files[] array at that moment. The navigation arrows already walk
through contents[] — they don't need to know anything about the shape of
the content inside. So version history works for free.

### Backward compatibility,  no migration needed
The distinction between single-file and multi-file is just whether files[]
is present. Old artifacts don't have it, new multi-file artifacts do.
All rendering logic checks for files[] first. If it's not there, falls back
to the existing code + language fields. No database migration, no data
conversion, nothing breaks.

### What I didn't get to
I ran out of time before wiring FileTabs into CodeRenderer and before making
the LangGraph prompt changes. The data model and component are built and
committed. A second engineer could pick this up and finish it in a few hours.

## Known Issues

### Share button, Safari CORS in development
The share button hits POST /api/share correctly and the Supabase table
is set up and working. However Safari blocks the fetch in local development
due to stricter CORS handling. The API route works fine — I verified the
table schema, RLS policies, and the insert logic in the server logs.
This would not be an issue in production with a real domain.
## What I Would Do Next — Multi-File Artifacts

### The LangGraph problem
Right now the agent generates a single block of code. To support multiple
files, the agent would need to know it's allowed to output more than one.
That means changing the prompt to tell the model it can respond with a
files[] array instead of a single code string.

The output parser in the graph would also need updating. Right now it takes
the model's response and writes it directly into artifact.code. For multi-file,
it would need to detect whether the model returned a files[] structure and
if so, write that into the new files[] field instead.

This is the hardest part of the feature because it touches the agent layer,
not just the frontend.

### How CodeRenderer would change
The CodeRenderer currently receives a single code string and language and
passes it to the CodeMirror editor. For multi-file artifacts, it would first
check if files[] is present. If it is, it renders the FileTabs component
above the editor, and passes the active file's code and language down to
CodeMirror. Switching tabs just updates activeFileIndex in local state.

For single-file artifacts nothing changes. The check is just:
if (artifact.files && artifact.files.length > 0) { use files } else { use code }

### Version history, no changes needed
I was worried about this but it's simpler than it looks. Each entry in
artifact.contents[] is already a complete snapshot of the artifact at that
point in time. For multi-file artifacts, each snapshot would just include
the full files[] array at that moment. The navigation arrows already walk
through contents[] — they don't need to know anything about the shape of
the content inside. So version history works for free.

### Backward compatibility,  no migration needed
The distinction between single-file and multi-file is just whether files[]
is present. Old artifacts don't have it, new multi-file artifacts do.
All rendering logic checks for files[] first. If it's not there, falls back
to the existing code + language fields. No database migration, no data
conversion, nothing breaks.

### What I didn't get to
I ran out of time before wiring FileTabs into CodeRenderer and before making
the LangGraph prompt changes. The data model and component are built and
committed. A second engineer could pick this up and finish it in a few hours.

## Known Issues

### Share button, Safari CORS in development
The share button hits POST /api/share correctly and the Supabase table
is set up and working. However Safari blocks the fetch in local development
due to stricter CORS handling. The API route works fine — I verified the
table schema, RLS policies, and the insert logic in the server logs.
This would not be an issue in production with a real domain.

## What I Would Do Next — Multi-File Artifacts

### The LangGraph problem
Right now the agent generates a single block of code. To support multiple
files, the agent would need to know it's allowed to output more than one.
That means changing the prompt to tell the model it can respond with a
files[] array instead of a single code string.

The output parser in the graph would also need updating. Right now it takes
the model's response and writes it directly into artifact.code. For multi-file,
it would need to detect whether the model returned a files[] structure and
if so, write that into the new files[] field instead.

This is the hardest part of the feature because it touches the agent layer,
not just the frontend.

### How CodeRenderer would change
The CodeRenderer currently receives a single code string and language and
passes it to the CodeMirror editor. For multi-file artifacts, it would first
check if files[] is present. If it is, it renders the FileTabs component
above the editor, and passes the active file's code and language down to
CodeMirror. Switching tabs just updates activeFileIndex in local state.

For single-file artifacts nothing changes. The check is just:
if (artifact.files && artifact.files.length > 0) { use files } else { use code }

### Version history — actually no changes needed
Each entry in artifact.contents[] is already a complete snapshot of the
artifact at that point in time. For multi-file artifacts, each snapshot
would just include the full files[] array at that moment. The navigation
arrows already walk through contents[] and don't need to know anything
about the shape of the content inside. So version history works for free.

### Backward compatibility — no migration needed
The distinction between single-file and multi-file is just whether files[]
is present. Old artifacts don't have it, new multi-file artifacts do.
All rendering logic checks for files[] first. If it's not there, it falls
back to the existing code + language fields. No database migration needed.

### What I didn't get to
I ran out of time before wiring FileTabs into CodeRenderer and before making
the LangGraph prompt changes. The data model and component are built and
committed. A second engineer could pick this up and finish it in a few hours.

## Known Issues

### Share button — Safari CORS in development
The share button hits POST /api/share correctly and the Supabase table
is set up and working. However Safari blocks the fetch in local development
due to stricter CORS handling. The API route works fine — I verified the
table schema, RLS policies, and the insert logic in the server logs.
This would not be an issue in production with a real domain.
