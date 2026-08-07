# Mission: AI Agents (Sprint 3)

## Why
Complete Sprint 3 of the course and earn the certificate. The immediate blocker is
Part 1's exercise: build a multi-step agent, run it, and read the resulting ReAct
loop in a LangSmith trace. Lessons should track what the course actually assesses,
not the wider agent literature.

## Success looks like
- Can state the pipeline-vs-agent distinction precisely enough to defend it in an assessment.
- Can build a working multi-step agent with `create_agent` + tools and get it traced in LangSmith.
- Can open a LangSmith trace and point at the Thought, Action, and Observation of each cycle.
- Can classify a system against the six-architecture spectrum (simple reflex → multi-agent).
- Can argue when an agent is the wrong tool, citing concrete failure modes.

## Constraints
- Part 1 is budgeted at ~5 hours total, ~2.5h of which is the LangSmith exercise.
- Exercise is Python + Jupyter. Requires a LangSmith account and an LLM API key.
- Already completed Sprint 2 (LangChain, RAG, function calling, `create_agent`, checkpointers,
  `thread_id`) — do not re-teach these.
- Prior agent experience outside the course: built an MCP server (`../mcp-linkedin-server`)
  and studied Vercel's eve framework. Mental model "agent = LLM in a loop with tools" is solid.

## Out of scope
- Sprint 3 Parts 2–4 (production state management, LangGraph internals, memory) until Part 1 is done.
- Agent frameworks other than LangChain/LangGraph.
- The theory of the non-LLM agent architectures (simple reflex, utility-based) beyond
  recognising and classifying them — the course only asks for classification.
