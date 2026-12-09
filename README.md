# oh-my-pstack

<img src="assets/logo.png" alt="pstack logo" width="128">

**[oh-my-pstack](https://github.com/lorenzk/oh-my-pstack) is an independently
maintained Pi adaptation of Lauren Tan's original
[Cursor pstack](https://github.com/cursor/plugins/tree/main/pstack).**

**This fork is optimized for working with Pi, not other agent hosts.**
Other-host support is retained but is not this fork's focus.

For the general workflow overview, see
[Cursor pstack](https://github.com/cursor/plugins/tree/main/pstack).
This README focuses on the Pi adaptation.

## Pi adaptations

- **Refreshed original Cursor pstack to 0.15.51.** Statechart now also
  compiles Lean 4 proofs into lemma graphs, proof trees, and audit reports.
  [`/skill:no-prose`](skills/no-prose/SKILL.md) audits agent-facing text and
  uses controlled ablations to evaluate remaining rules. Use
  [`/skill:reframe`](skills/reframe/SKILL.md) to find the expert terms for a
  vague idea, verify examples, and rewrite the description.
- **Shorter workflows:** Architect, How, Why, and Reflect are self-contained,
  and multi-PR planning uses one evidence checklist
  instead of the retired plan-checker CLI. Poteto-mode gives workers a shared
  brief without granting nested delegation or merge authority. Statechart
  handles TLC's Windows line endings and supports native Windows through Node.
  This fork keeps its configured model policy, the Orchestrate playbook, and
  root-owned approval and merge gates rather than adopting Cursor defaults.
- **Integrated and extended Gabriel Aguiar's deterministic Pi routing.** The router resolves configured model roles, launches
  through `pi-subagents`, and records requested versus observed routes in a
  validated session ledger. Adds `pstack_launch`, `pstack_panel`,
  `pstack_followup`, `pstack_status`, `/pstack-doctor`, and `/pstack-routes`.
- **Tightened Pi execution and setup:** separate read, web-evidence, and
  MCP-evidence profiles; explicit MCP opt-in; isolated writer/researcher panels;
  reasoning-budget preservation; explicit fast-mode handling; completion
  reconciliation after reload/resume; and corrected structured RPC calls.
  Clarified sibling-skill path resolution on Pi.
- **Hardened upstream syncing:** protect all adapted paths, reject dirty sources
  and managed-file drift, read immutable Git snapshots, and avoid deleting
  local-only skills. Preserve these safeguards when integrating upstream fixes.
- **Expanded verification** with routing, extension, portability, refresh, and
  sync regression tests, strict TypeScript checks, and a Pi registration probe.

Details: [Pi routing adaptation](docs/pi-routing-adaptation.md),
[0.15.2 refresh](docs/upstream-refresh-2026-09.md),
[0.15.10 refresh](docs/upstream-refresh-0.15.10.md),
[0.15.23 refresh](docs/upstream-refresh-0.15.23.md), and
[0.15.36 refresh](docs/upstream-refresh-0.15.36.md).

## Install this fork on Pi

```bash
pi install https://github.com/lorenzk/oh-my-pstack
pi install npm:pi-subagents
```

Requires `pi-subagents` 0.57.0 or later. Restart Pi, run `/subagents-doctor`,
configure your project with `setup-pstack`, then run `/pstack-doctor`.
Install the whole package, not just copied skill files; older duplicate skills
can shadow it. Web research also requires `pi-web-access`; MCP-backed work
requires a loaded MCP adapter.

For a local checkout:

```bash
pi install /absolute/path/to/oh-my-pstack
```

## Development

Install Pi first and keep its launcher on `PATH`. Development checks use that
host's packages; this checkout does not install a separate Pi or create a local
`node_modules/.bin/pi`. Node.js 22.19 or newer is required.

```bash
npm install
npm test
npm run verify
npm run typecheck
npm run test:sync
npm run test:pi

# Bundled PR watcher
bun install --cwd skills/poteto-mode/scripts --frozen-lockfile
bun run --cwd skills/poteto-mode/scripts test

# Statechart compiler and recorded TLC and Lean fixtures
npm install --prefix skills/statechart/scripts --ignore-scripts --no-package-lock
npm run test:statechart
npm run typecheck:statechart
```

Managed and global npm Pi installations are detected automatically. Set `PI_BIN`
to select a different launcher. For custom wrappers, set `PI_PACKAGE_DIR` to the
installed `@earendil-works/pi-coding-agent` package directory for tests and
TypeScript checks (and `PI_BIN` for the registration probe).

For live TLA+ tests, set `JAVA` to a JDK's `java` launcher (Java 11+) and
`TLA2TOOLS` to the TLC 1.7.4 jar. For live Lean tests, set `LEAN_SYSROOT` to a
Lean v4.34.1 toolchain containing `bin/lean` and `bin/lake`. The corresponding
live tests are skipped without those tools. The recorded fixtures need neither. The statechart launcher can install its pinned tools with mise when
permitted. SVG rendering uses Pele separately, outside the repository. Video
catch-up requires available rendering and frame-inspection tools.

The original Cursor repository remains the content authority, pinned in
`upstream.lock.json`. Protected adaptations require a human merge decision;
the updater never silently overwrites them.

## License and attribution

MIT. See [LICENSE](LICENSE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
Credit to Lauren Tan for the original pstack and Gabriel Aguiar for the
deterministic Pi router integrated here.
