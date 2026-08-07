# Working notes

## How this learner works
- **Answers tersely and correctly.** "a loop to make it an agent", "the query never
  changes and the loop count is fixed". Don't mistake brevity for shallowness — probe
  rather than re-explain.
- **Responds well to counterexamples.** The `for i in range(5)` counterexample produced
  both missing conditions immediately. Prefer "here is a thing that looks like X but
  isn't — what's missing?" over expository explanation.
- **Wants the hands-on artefact.** Chose "do the LangSmith exercise" over exam fluency.
  Keep theory subordinate to getting something running and inspectable.

## Teaching decisions made
- Theory is compressed hard; the architecture-spectrum table and pros/cons list are
  deferred to end-of-sprint retrieval practice rather than taught as sections. They are
  pure recall and the learner's goal is the exercise.
- Lessons must flag the *paper ReAct vs tool-calling ReAct* gap wherever traces come up.
  It is the most likely source of "my trace doesn't look like the diagram" confusion.

## Environment / setup
- EU-based (Berlin). LangSmith EU accounts need
  `LANGSMITH_ENDPOINT=https://eu.api.smith.langchain.com` — a US-default setup will
  silently send traces nowhere useful. Check this before the exercise.
- Exercise is Python + Jupyter; the rest of this repo is TypeScript. Python env not yet
  confirmed to exist.

## Open threads
- Unanswered question from the first session, folded into lesson 0001: how many model
  spans and tool spans in a 3-region-lookup-plus-ticket trace.
- Need to confirm whether the course supplies a starter notebook for the exercise.
