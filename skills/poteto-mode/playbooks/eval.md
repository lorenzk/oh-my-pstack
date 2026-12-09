### Eval

**You own the experiment design. Plan, blind, run, synthesize.** Scale the design to the change: skip full evals for mechanical fixes and use only controls that can change the decision.

**Non-negotiables for blinding:**

- No `eval`, `test`, `judge`, `experiment`, `rubric`, `score`, `compare`, `benchmark`, `candidate`, or `arena` in any directory, file, or prompt the candidate sees.
- The candidate prompt looks like an organic user request. State the goal, not the meta.
- No chain-eliciting cues. Don't ask the candidate to list which skills, principles, or files they applied. Ask for design notes generally and grade chain-following from code shape, not self-report.
- Sanitize directory and slug names. Use project-shaped names a user might pick.
- Don't tell the candidate other candidates exist.
- The judge can know it's judging but sees outputs by sanitized label only, never by model name.
- Comparing variants: one judge scores both sets on one scale, blind to their origin. For pairwise judging, swap A/B order across two passes, count order flips as ties, and check verbosity bias.

**Steps:**

1. **Frame and preregister.** Freeze variants, tasks, checks, exclusions, and promotion threshold. Pair against an unmodified control with identical `(task, model)` cells. Add a negative control when the change could over-trigger. For multi-part changes, use minimal-subset or leave-one-out ablation. Define deterministic checks first; keep checks and any subjective rubric (3-6 criteria) hidden from candidates.
2. **Set up sanitized workspaces.** Per-candidate working dir with the variant in place. Plant any context an organic task would have: a project skeleton, the skills the candidate would naturally read.
3. **Author organic prompts.** Use what a user would type. Pilot the baseline to detect floor or ceiling effects. No leakage of what's being measured.
4. **Start N parallel candidates** through the active adapter per the **arena** skill's Phase B. Each works in its own sanitized directory. Match prompts and configured model, reasoning, and fast choice within each cell. Run at least two fresh replicates per cell when variance could flip the result. Report spread or pass rates; gaps within noise are inconclusive. Keep root-owned delegation and validate routes through `pstack_status` on Pi.
5. **Grade deterministically first.** If checks do not decide the outcome, start an independent blinded `reviewer` through the **arena** skill's Phase C with a configured judge from another vendor. Send only sanitized artifacts and the subjective rubric, never runtime routing details. Report unavailable judge capability rather than inventing a model.
6. **Verify the chain from session history, not self-report.** Read each candidate's workspace-scoped history through the active adapter's known-session evidence surface. Do not scan unrelated workspaces or private sessions. Confirm treatment opened the variant and control did not read sibling variants, excluded git history, or other runs. Grade from actual file opens and output shape, not self-report. Report contamination and missing transcript evidence. Include intention-to-treat totals for all assigned runs before any per-protocol slice.
7. **Read every candidate output yourself** end to end. Compare to the judge's verdict. Disagreement means the judge may be biased or the rubric is ambiguous. For prose or judgment, include blinded baseline-versus-variant pairs for operator inspection. Synthesize.

**Reply:** variants, checks and rubric, per-candidate notes, spread and gaps, judge verdict if run, blinded pairs when relevant, and a recommendation to promote, trim, or reject.
