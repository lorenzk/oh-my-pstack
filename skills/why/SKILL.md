---
name: why
description: "Use for 'why does X work this way', design rationale, regressions, postmortems, or data-backed thresholds. Returns a cited account of decisions and tradeoffs. Use how for runtime behavior."
disable-model-invocation: true
---

# Why

Answer from the record, not from the shape of the code. Read the commits and PR discussions that introduced and changed the target, not just the latest commit. Cite what the authors wrote, distinguish inference from evidence, and say what the record does not answer.

For a narrow question, trace Git and any linked PR directly. Where that trail is thin or the question spans sources, discover the available ticket, docs, chat, observability, error-tracking, or analytics tools. Use one read-only brief per relevant source. On Pi, call `pstack_launch` with model role `why investigators`: `explorer` for local Git, `researcher` for web evidence, or `researcher` with `mcp: true` for an MCP-backed source. For multi-source findings, use `pstack_launch` with model role `why synthesizer` and execution role `synthesizer`. Verify tool access, forbid writes, validate each result with `pstack_status`, and report gaps per the [runtime contract](../pstack-pi/references/runtime.md).

Report the conclusion, citations, competing explanations when supported, and what remains uncertain. Name searches that returned nothing or could not run. If this precedes a change, name what the evidence says to preserve or avoid.
