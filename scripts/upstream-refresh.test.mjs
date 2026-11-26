import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { isProtectedPath, normalizeContent } from "./sync-upstream.mjs";

const root = new URL("../", import.meta.url);
const load = path => readFile(new URL(path, root), "utf8");

test("decision logger initializes empty logs, appends without destroying rows, and escapes cells", async () => {
  const dir = await mkdtemp(join(tmpdir(), "pstack-log-"));
  try {
    const path = join(dir, "decisions.tsv");
    await writeFile(path, "");
    const log = (phase, decision) => {
      const run = spawnSync("bash", [new URL("skills/show-me-your-work/scripts/log.sh", root).pathname, path, phase, decision, "why", "artifact", "open"], { encoding: "utf8" });
      assert.equal(run.status, 0, run.stderr);
    };
    log("start", "=untrusted\tcell\nnext");
    const first = await readFile(path, "utf8");
    assert.equal(first.split("\n")[0], "ts\tphase\tdecision\twhy\tevidence\tresult");
    assert.equal(first.trimEnd().split("\n").length, 2);
    assert.equal(first.trimEnd().split("\n")[1].split("\t")[2], "'=untrusted cell next");
    log("verify", "passed");
    const next = await readFile(path, "utf8");
    assert.ok(next.startsWith(first));
    assert.equal(next.trimEnd().split("\n").length, 3);
  } finally { await rm(dir, { recursive: true, force: true }); }
});

test("new portable adaptations remain protected and model defaults are normalized", () => {
  for (const path of ["skills/poteto-help/SKILL.md", "skills/correct/SKILL.md", "skills/benchmark-checklist/SKILL.md"]) assert.equal(isProtectedPath(path), true);
  assert.equal(normalizeContent("grok-4.7-xhigh-fast / claude-opus-5-5-max"), "host-configured role/model / host-configured role/model");
});

test("Reframe is explicit-only and discoverable in Pi help", async () => {
  const skill = await load("skills/reframe/SKILL.md");
  assert.match(skill, /^name: reframe$/m);
  assert.match(skill, /^disable-model-invocation: true$/m);
  const help = await load("skills/poteto-help/SKILL.md");
  assert.ok(help.includes("[reframe](../reframe/SKILL.md)"));
  const readme = await load("README.md");
  assert.ok(readme.includes("[`/skill:reframe`](skills/reframe/SKILL.md)"));
});

test("refreshed workflows keep Pi gates, fresh owners, and benchmark evidence", async () => {
  const mode = await load("skills/poteto-mode/SKILL.md");
  assert.match(mode, /fresh session for new work, fix rounds, retries, follow-ups/);
  assert.match(mode, /principle-explain-the-number/);
  const full = await load("skills/poteto-mode/playbooks/autopilot-full.md");
  assert.match(full, /code-ready/);
  assert.match(full, /at least two diff-audit lanes/);
  assert.match(full, /Only the root squash-merges/);
  assert.match(full, /Native Pi has no built-in/);
  const swarm = await load("skills/swarm/SKILL.md");
  assert.match(swarm, /brief names the exact SHAs/);
  assert.match(swarm, /sample count/);
  assert.match(swarm, /respawn that worker once/);
  const help = await load("skills/poteto-help/SKILL.md");
  assert.match(help, /\/skill:setup-pstack/);
  assert.doesNotMatch(help, /add-plugin|Custom Mode keeps it on|docs\/guide\//);
});
