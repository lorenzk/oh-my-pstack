---
name: architect
description: "Sketch types, signatures, and module structure before code. Use for /architect, 'architect this', 'design this', or non-trivial work where jumping to code would lock in the wrong shape."
disable-model-invocation: true
---

# Architect

Trace the affected systems before writing code. Sketch two structurally different designs: caller usage, types, signatures, and module boundaries. Prefer the design where each piece of state has one owner, each task has one path, and callers need to know least. Record the tradeoff that settled the choice.

For a large or contested design, run [arena](../arena/SKILL.md) with the configured `architect runners` model role. On Pi, Arena calls `pstack_panel`; choose the design execution role independently, require two distinct candidates, and validate results per the [runtime contract](../pstack-pi/references/runtime.md). If policy or delegation is missing, report the gap instead of substituting models.

If the caller asked for a sketch or checkpoint, stop at the design. Otherwise implement within the task's authorization. If implementation repeatedly needs workarounds or leaks ownership across boundaries, trace the new constraints and redesign instead of patching the sketch.
