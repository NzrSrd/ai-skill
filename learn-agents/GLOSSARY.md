# AI Agents Glossary

Canonical language for this workspace. Terms are added only once demonstrated, not on
first exposure — so this file doubles as a record of what is genuinely known.

## Terms

**Agent**:
An LLM placed inside a loop with state, tool execution, and a model-controlled stopping
rule. Function-calling alone does not qualify.
_Avoid_: AI assistant, autonomous AI, bot

**Pipeline**:
A system whose next step is always predetermined by the developer, even when it calls tools.
_Avoid_: Chain, workflow (both are used loosely elsewhere; "pipeline" is the contrast term here)

**Tool**:
A capability the model can invoke to reach outside itself — an API, database, or side
effect. Not for work the model can do by reasoning over context it already has.
_Avoid_: Function, plugin, skill

**State**:
The accumulated context a decision is conditioned on: the conversation so far,
intermediate results, retrieved documents, errors.
_Avoid_: Memory, context window, history

**Loop invariant**:
The guarantee that every iteration's decision is conditioned on the entire accumulated
state, not just the original user prompt.
_Avoid_: Context passing, feeding results back

**Stopping rule**:
The condition that ends the loop. In an agent it belongs to the model; in a pipeline it
belongs to the developer.
_Avoid_: Exit condition, termination, max iterations (the last is a *guardrail* on the
stopping rule, not the rule itself)

**ReAct**:
The agent pattern in which the model alternates reasoning about the next step, acting via
a tool call, and observing the result — each observation conditioning the next reasoning step.
_Avoid_: Reason-act loop, thought-action loop

## Ambiguities resolved

- **"Agent" in the course vs. in AI generally.** The six-architecture table (simple reflex,
  model-based reflex, goal-based, learning, utility-based, multi-agent) uses "agent" in the
  classical AI sense, where a thermostat qualifies. In this workspace, unqualified "agent"
  always means the LLM sense above; the classical sense is written "agent architecture".
- **ReAct the paper vs. ReAct the pattern.** The 2022 paper parses `Thought:/Action:/Observation:`
  out of generated *text*. Modern implementations use structured `tool_calls`. Both are ReAct;
  this workspace means the pattern unless the paper is named.
