---
name: how
description: "Use for 'how does X work', code walkthroughs before changing something, and placement, ownership, or layering questions. Explains subsystem architecture and runtime flow. Use why for motivation."
disable-model-invocation: true
---

# How

State your interpretation if the scope is ambiguous. Produce a read-only architectural explanation a senior engineer can use to start working in the subsystem.

- Default to one child that traces and explains in one pass. On Pi, use `pstack_launch` with model role `how explainer` and execution role `synthesizer`.
- For a broad or cross-cutting question, first launch two to four independent, read-only traces via `pstack_launch` with model role `how explorer` and execution role `explorer`. Give each child a distinct angle and the original question; give the explainer their validated findings.

Require `pstack_status` success with empty failure lists on each result. Follow the [runtime contract](../pstack-pi/references/runtime.md); if policy or delegation is missing, report the gap.

Present the explanation with light edits. Cover the overview, key concepts, runtime flow, where the logic lives, and gotchas. Cite the relevant paths and symbols, and distinguish traced behavior from what still needs a run.
