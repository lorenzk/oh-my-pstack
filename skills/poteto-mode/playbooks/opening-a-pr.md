### Opening a PR

Open a PR only when authorized. Work from a clean worktree off trunk; give each concurrent writer its own worktree and branch. Keep unrelated work out and organize the authorized change into small, landable commits. Apply [unslop](../../unslop/SKILL.md) before commit and [no-comments](../../no-comments/SKILL.md) before review.

Use a `type(scope): subject` title. Apply [technical-writing](../../technical-writing/SKILL.md) to the body: a one-minute briefing under 40 lines, with `## Why`, `## What changed`, `## Scope`, `## Tradeoffs`, `## Blast Radius`, and `## Verification` in that order. Drop empty sections. Link evidence and give one primary number with units for a performance change.

Choose one forge for the run: `gh` by default, or `origin pr` if Origin's CLI resolves the repo. Do not require Graphite. Use the built-in PR tool for create/edit/retarget/ready when present and the chosen forge for other operations. Open ready: `draft: false` with the tool, `--status open` with Origin, or omit `--draft` with `gh`. Confirm the result before reporting it.

Target trunk for independent work. For a genuine dependency, branch from the parent's exact tip and target that PR's branch. Retarget only the next child to trunk after its parent lands, per [Shipping](shipping.md); recheck patch-id, mergeability, and CI.

The root reviews the frozen diff before authorizing a delegated opener. Use one bounded `mechanical` session for the authorized commit, push, and creation only. The opener returns the URL. Opening does not start Babysit; the operator must request it separately, except where the Autopilot program brief authorizes the root to start it at code-ready.
