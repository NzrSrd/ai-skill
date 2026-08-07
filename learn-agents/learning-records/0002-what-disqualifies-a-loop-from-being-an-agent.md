# A loop is not sufficient: state-conditioning and model-owned stopping

Given a counterexample — a `for i in range(5)` loop calling the same search tool with an
unchanged query — identified both missing conditions unprompted: the query never changes,
and the loop count is fixed. These map exactly onto the course's *loop invariant*
(decisions conditioned on accumulated state) and its rule that the stopping rule belongs
to the model.

**Why it matters:** This is the load-bearing distinction for all of Sprint 3 Part 1 —
pipelines vs agents, normal RAG vs agentic RAG, and the "when is an agent appropriate"
learning outcome are all restatements of it. It is now safe to *apply* the distinction to
new cases rather than re-establish it.

**Evidence:** Answered "the query never changes and the loop count is fixed" with no
hints beyond being told to look at loop inputs and termination.

**Implications:** Agentic RAG can be taught as a two-minute corollary rather than a
section. The open edge is now observability — turning this understanding into the ability
to read a real trace, which is what the Part 1 exercise assesses.
