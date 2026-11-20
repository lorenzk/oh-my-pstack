### Multi-phase or multi-PR plan

The plan is the deliverable. Do not implement. Skip a plan for one or two obvious files unless requested.

1. Set scope, constraints, and a checkable end state. Settle observable forks with [Prototype](prototype.md); ask only about choices evidence cannot settle.
2. Write one checklist at the requested path, or a project-local path by default. For tool or dependency updates, keep the agent plan outside the repository unless the operator requests a committed record. Lead with what changes, PRs in landing order, and dependencies. Independent PRs branch from trunk; stack only genuine dependencies. Give each PR its own scope, files, result, and evidence boxes.
3. Name the unit checks and real-surface scenarios with pass predicates. A bug fix needs the same failing-then-passing repro. For performance work, name the metric, interleaved probe, measured trunk baseline, and failure threshold. Record inapplicable checks and missing capabilities separately; missing required evidence is not a pass. Interaction changes require operator review before merge.
4. Name the execution playbook: [Autopilot-full](autopilot-full.md) only when merges are authorized, [Autopilot-stack](autopilot-stack.md) for handoff, or [Orchestrate](orchestrate.md) for a standing program. Use their code-ready, CI, and root-owned landing gates. For unattended work record a durable goal, trunk re-read, hourly audit, and change-only status policy. If the host has no scheduler, checkpoint and report the gap.
5. Hand back the plan path, PR dependencies, review gates, and what remains unproven. Stop until the operator explicitly authorizes execution.
