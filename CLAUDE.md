# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

A personal workspace for **authoring Claude Code skills** and the example projects built while using them. It contains two independent pieces that do not share a runtime:

1. **`.claude/skills/tutor/`** — a Claude Code *skill* (the primary deliverable). `SKILL.md` is a prompt, not code: its YAML `description` is the sole trigger mechanism (Claude reads it to decide when to invoke the skill), and the Markdown body is the tutoring playbook Claude follows.
2. **`mcp-linkedin-server/`** — a standalone MCP server, produced as a hands-on learning artifact during a tutor session. Real code with its own `package.json`.

`eve-agents-study-sheet.md` is a study note (output of the tutor skill), not part of any build.

### Authoring the skill

`.claude/skills/<name>/SKILL.md` is auto-discovered by directory name; the YAML front matter carries only `name` + `description`. Two things make the difference between a skill that fires and one that sits unused:

- The `description` must enumerate **trigger phrasings a user would actually type** ("help me understand X", "quiz me on this"), not just describe the capability. `tutor`'s description is the worked example — imitate its shape.
- The body is a playbook addressed to Claude in the second person, stating a single governing principle up front and then behavioral rules. Prefer "do this instead of that" contrasts over feature lists; that's what survives being read mid-task.

## mcp-linkedin-server

A minimal [Model Context Protocol](https://modelcontextprotocol.io) server over stdio, exposing job-search capabilities backed by the **Arbeitnow** public job board API (`https://www.arbeitnow.com/api/job-board-api` — no auth, no API key).

Commands (run from `mcp-linkedin-server/`):

```bash
npm install                                          # first-time setup
npx tsx server.ts                                    # run the server (listens on stdio, silent until a client connects)
npx @modelcontextprotocol/inspector npx tsx server.ts # run + open the Inspector UI to call tools/resources by hand
# CLI (non-interactive) checks:
npx @modelcontextprotocol/inspector --cli npx tsx server.ts --method tools/list
npx @modelcontextprotocol/inspector --cli npx tsx server.ts --method tools/call --tool-name fetchJobPosts --tool-arg location=Berlin --tool-arg position=engineer
npx @modelcontextprotocol/inspector --cli npx tsx server.ts --method resources/read --uri "jobs://all"
npx @modelcontextprotocol/inspector --cli npx tsx server.ts --method resources/list           # static resources only
npx @modelcontextprotocol/inspector --cli npx tsx server.ts --method resources/templates/list # where job://{id} shows up
```

The CLI Inspector is the only test harness — after changing `server.ts`, re-run the relevant `--method` call above to confirm the capability still responds.

There is **no build, lint, or test setup**: the `package.json` `test` script is the npm stub, there is no `tsconfig.json` despite the `typescript` devDependency, and `main: index.js` is vestigial (no such file). `tsx` runs the TypeScript directly — nothing type-checks it, so type errors surface only at runtime.

### Architecture (`server.ts`)

Everything lives in one file, structured as: create `McpServer` → register capabilities → `connect(StdioServerTransport)`. Three entry points, each with its own data-fetching function:

| Entry point | Kind | Backing function | Notes |
|---|---|---|---|
| `fetchJobPosts` | tool (action) | `getFromLinkedIn(location, position)` | Filters the feed client-side; empty strings match everything |
| `job://{id}` | dynamic resource (`ResourceTemplate`) | `getJobById(id)` | Feed has no by-id endpoint, so it fetches all and finds by `slug` |
| `jobs://all` | static resource (plain URI string) | `getFromLinkedIn("", "")` | Unfiltered — but still capped at 10 by the shared `.slice(0, 10)` |

Key patterns to preserve when extending:

- **Stable interface, swappable implementation.** Each capability's data source is isolated in its own function. The tool/resource signatures (names, params, `content`/`contents` return shapes) are the contract; swap what's inside the fetch functions freely.
- **Each entry point has its own implementation** — changing one data-fetch function does not affect the others. (A past bug: the tool used real data while the resource still returned mock data.) When changing the data source, update every fetch function.
- **`tsx` does not hot-reload.** After editing `server.ts`, restart the running server/Inspector for changes to take effect.
- Tools return `content: [...]` (singular); resources return `contents: [...]` (plural). Arbiter-of-honesty detail: Arbeitnow exposes no applicant count and `created_at` is a unix-seconds timestamp (converted to ISO in the mappers).
- **`inputSchema` here is a full `z.object({...})`, not a raw shape** — correct for SDK `^1.30` with zod 4 (verified: `tools/list` emits proper JSON Schema). Older MCP examples pass a bare `{ location: z.string() }`; don't "fix" this to match them.
- **A `ResourceTemplate` registered with `{ list: undefined }` is invisible to `resources/list`** — `job://{id}` only appears under `resources/templates/list`. Absence from `resources/list` is by design, not a registration failure.

Behaviors that look like bugs but are current intent — confirm before "fixing":

- **Only page 1 of the feed is ever fetched** (~175 postings; `links.next` points at page 2, unused). So `getJobById` can miss a live posting purely because it sits on a later page — its "may have dropped off the current feed" message covers pagination too, not just staleness.
- **`.slice(0, 10)` caps every `getFromLinkedIn` caller**, so `jobs://all` is 10 jobs, not all of them. Raise or parameterize it deliberately if a caller needs more.
- **A remote posting matches any location query.** The location predicate is `location-substring-match || j.remote`, so e.g. a remote Cologne job comes back in a `location=Berlin` search.
- **The position predicate is OR-over-words** (`pos.split(/\s+/).some(...)` against title + tags), so `"frontend engineer"` matches anything with *either* word.

## Conventions

- The name "linkedin" throughout the MCP server is historical; the actual data source is Arbeitnow (LinkedIn has no usable public jobs API). Prefer real, ToS-clean, keyless APIs for job data; never use account credentials for scraping.
- Secrets belong in a git-ignored `.env` (already ignored) as scoped API keys — not passwords.
