import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";
import { isProtectedPath } from "./sync-upstream.mjs";

const root = new URL("../", import.meta.url);
const load = path => readFile(new URL(path, root), "utf8");

test("package and plugin versions agree", async () => {
  const [pkg, lock, claude, codex] = await Promise.all(
    ["package.json", "package-lock.json", ".claude-plugin/plugin.json", ".codex-plugin/plugin.json"]
      .map(async path => JSON.parse(await load(path))),
  );
  assert.match(pkg.version, /^\d+\.\d+\.\d+-pi\.\d+$/);
  for (const manifest of [lock, lock.packages[""], claude, codex]) {
    assert.equal(manifest.version, pkg.version);
  }
});

test("shortened workflows no longer ship or rely on the retired references", async () => {
  for (const name of ["architect", "how", "reflect", "why"]) {
    const path = `skills/${name}/SKILL.md`;
    assert.equal(isProtectedPath(path), true, path);
    const source = await load(path);
    assert.doesNotMatch(source, /\breferences\/(?!runtime\.md)/);
    assert.ok(!(await readdir(new URL(`skills/${name}/`, root))).includes("references"), name);
  }
});

test("a multi-PR plan asks for real evidence and stops before execution", async () => {
  const plan = await load("skills/poteto-mode/playbooks/multi-phase-plan.md");
  assert.match(plan, /The plan is the deliverable\. Do not implement/);
  assert.match(plan, /real-surface scenarios with pass predicates/);
  assert.match(plan, /Interaction changes require operator review before merge/);
  assert.match(plan, /hourly audit/);
  assert.match(plan, /Stop until the operator explicitly authorizes execution/);
  for (const [dir, name] of [["scripts", "check-plan.mjs"], ["scripts", "check-plan.test.ts"], ["references", "plan.md"]]) {
    assert.ok(!(await readdir(new URL(`skills/poteto-mode/${dir}/`, root))).includes(name), name);
  }
});

test("the shared worker brief preserves the root's authority", async () => {
  const path = "skills/poteto-mode/worker.md";
  assert.equal(isProtectedPath(path), true);
  assert.match(await load("skills/poteto-mode/SKILL.md"), /Start each child brief with `Read .*\/worker\.md before anything else/);
  const worker = await load(path);
  assert.match(worker, /The root owns delegation, approvals, topology, and any authorized landing/);
  assert.match(worker, /Children never start children, merge, or arm auto-merge/);
  assert.match(worker, /Do not write, commit, push, or open a PR unless the kickoff authorizes it/);
});
