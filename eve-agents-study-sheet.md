# eve Agents — Study Sheet

*From your tutoring session. Goal: build an agent with Vercel's **eve** framework.*

---

## The one-sentence mental model

> **An agent is an LLM in a loop with tools.** The model is the *brain* that decides; tools are the *hands* that act.

**Why the loop?** The model can't know a tool's result until the tool runs. The loop feeds each result back so the model can *react* and pick the next step. `search → see prices → pick cheapest → book` = multiple trips through the loop.

---

## The three ideas (recall these first, then check)

1. **Loop** — so the agent can react to each tool result and chain steps.
2. **Tool rule** — a tool is *only* for what the model **can't do by thinking**: reach the outside world, or cause a real side effect. Filtering & summarizing text it already has = the brain's job, **no tool needed**.
3. **Durable** — steps are checkpointed, so a crash *resumes* instead of *restarts* → no repeated side effects (e.g. no double-booking).

**Quick self-test — tool or not?**
- "Send the summary as an email" → **tool** (leaves the building, real side effect)
- "Translate a job description to German" → **not a tool** (brain does it natively)

---

## eve folder anatomy

An agent is a *directory of files* — like Next.js routing, files auto-register (no manual wiring).

| File / folder | What it is | Role |
|---|---|---|
| `instructions.md` | Plain-English role & behavior | Configures the **brain** |
| `agent.ts` | Model choice + runtime settings | Picks the **brain** |
| `tools/*.ts` | TS functions the agent can call (drop a file = new ability) | The **hands** |
| `skills/*.md` | Reusable markdown playbooks | Guidance for the brain |
| `channels/` | Slack / Discord / Teams connectors | Message in/out |

Names matter: **tool names and `.describe()` text are read by the model** to decide what to call — they're effectively part of the prompt. Use clear verbs.

---

## Your agent: LinkedIn job summarizer

**Design insight you found:** filtering ("Berlin frontend only") and summarizing both live in `instructions.md`, not in tools. That collapsed the agent to **one tool**.

`instructions.md`
```markdown
# Role
You are a job-search assistant. Each morning you fetch the latest
LinkedIn job posts and give the user a short, scannable summary.

# What to do
1. Call `fetchJobPosts` to get today's posts.
2. Keep only frontend roles based in Berlin (remote-in-Germany counts).
3. For each match, summarize in 2 lines: **role @ company** — key requirements, then the link.
4. If there are no matches today, say so plainly. Don't invent posts.
```

`tools/fetchJobPosts.ts` *(shape is right; verify exact eve API in the docs)*
```typescript
import { z } from "zod";

export const description = "Fetch recent LinkedIn job posts for a given location and position.";

export const parameters = z.object({
  location: z.string().describe("City or region, e.g. 'Berlin'"),
  position: z.string().describe("Role keyword, e.g. 'frontend engineer'"),
});

export default async function fetchJobPosts({ location, position }) {
  const posts = await getFromLinkedIn(location, position); // your real fetch
  return posts.map((p) => ({
    companyName:    p.company,
    postCreatedAt:  p.createdAt,   // <- lets the brain filter to "today"
    jobDescription: p.description,
    applicantCount: p.applicants,
  }));
}
```

**Why this design is good:** flexible params (works beyond Berlin/frontend) · structured return (brain can sort/filter/reason over fields) · `postCreatedAt` makes "today" honorable.

---

## Loose ends to explore next

- `channels/` — deliver the summary to Slack/email, and how scheduling ("each morning") works.
- eve's exact tool/config API — confirm syntax against Vercel's eve docs.

## Review schedule (spacing beats cramming)

- [ ] **Tomorrow** — cover this sheet, answer the 3 ideas + self-test from memory.
- [ ] **In ~3 days** — same, then actually scaffold the folder.
