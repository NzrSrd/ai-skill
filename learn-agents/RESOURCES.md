# AI Agents Resources

Sources verified live on 2026-08-06. Version-sensitive items (LangChain/LangSmith APIs)
are re-checked before any lesson that depends on them — the `create_agent` import path
moved once already.

## Knowledge

### Primary — the ideas
- [Paper: _ReAct: Synergizing Reasoning and Acting in Language Models_ — Yao et al., 2022](https://arxiv.org/abs/2210.03629)
  The original ReAct paper. Use for: the precise claim (reasoning traces and actions
  interleaved, each improving the other) and the benchmarks. Note it uses *text-parsed*
  `Thought:/Action:/Observation:`, not modern structured tool calls — that gap matters
  when reading a trace.
- [Article: _Building Effective Agents_ — Anthropic](https://www.anthropic.com/engineering/building-effective-agents)
  Cited in the course as optional reading. Use for: the workflow-vs-agent taxonomy and
  the "don't build an agent if a pipeline will do" argument. Best source for the mission's
  "argue when an agent is wrong" outcome.
- [Article: _LLM-Powered Autonomous Agents_ — Lilian Weng](https://lilianweng.github.io/posts/2023-06-23-agent/)
  Cited in the course. Use for: planning, memory, and tool-use decomposition of an agent.

### Primary — the tooling (verified 2026-08-06)
- [Docs: LangChain — Agents](https://docs.langchain.com/oss/python/langchain/agents)
  Canonical `create_agent` reference. Verified: import is `from langchain.agents import create_agent`;
  params `model`, `tools`, `system_prompt`, `checkpointer`, `response_format`, `middleware`.
  Use for: anything about building the agent in the exercise.
- [Docs: LangSmith — Observability Quickstart](https://docs.langchain.com/langsmith/observability-quickstart)
  Verified: tracing needs only env vars, no code change, when using LangChain/LangGraph.
  `LANGSMITH_TRACING=true`, `LANGSMITH_API_KEY`, optional `LANGSMITH_PROJECT`, and
  `LANGSMITH_ENDPOINT=https://eu.api.smith.langchain.com` for EU accounts.
- [Docs: LangSmith — Trace with LangGraph](https://docs.langchain.com/langsmith/trace-with-langgraph)
  Use for: what the trace tree looks like. Caveat: span names follow *your* graph's node
  names, so the docs cannot tell you exactly what you'll see — read your own trace.

### Secondary
- [Article: _Agentic RAG_ — Weaviate](https://weaviate.io/blog/what-is-agentic-rag)
  Cited in the course for the agentic-RAG section.

## Wisdom (Communities)

- Course Discord — Sprint 3 channel (linked from the course material).
  Use for: the exercise specifically. Other learners hit the same LangSmith setup
  problems; highest-signal place for "my trace looks wrong" questions.
- [r/LangChain](https://reddit.com/r/LangChain)
  Use for: LangChain version churn and "is this still the right API" questions.
  Moderate signal — verify claims against the docs above.

## Gaps

- **No verified source for the course's six-architecture table** (simple reflex →
  multi-agent). It descends from Russell & Norvig's *AIMA* Ch. 2 agent taxonomy, but the
  course's LLM-connection column is the course's own gloss. Treat the PDF as the
  authority for assessment purposes; find an AIMA reference if depth is ever needed.
- **No worked example of the exercise's expected output.** The PDF gives the task but no
  rubric. If the course provides one, add it here.
