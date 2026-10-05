import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync, existsSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';

const source = readFileSync(new URL('./pin.mjs', import.meta.url));

function fixture(run) {
  const root = mkdtempSync(join(tmpdir(), 'impeccable-pin-'));
  const scripts = join(root, 'fixture-scripts');
  mkdirSync(scripts);
  writeFileSync(join(root, 'package.json'), '{}');
  writeFileSync(join(scripts, 'pin.mjs'), source);
  writeFileSync(join(scripts, 'command-metadata.json'), JSON.stringify({
    audit: { description: 'Review "quoted": UI\nwith a second line.', argumentHint: '["target"]' },
  }));
  const invoke = (...args) => spawnSync(process.execPath, [join(scripts, 'pin.mjs'), ...args], { cwd: root, encoding: 'utf8' });
  const install = (harness, name = 'impeccable') => {
    const path = join(root, harness, 'skills', name);
    mkdirSync(path, { recursive: true });
    writeFileSync(join(path, 'SKILL.md'), '# Fixture skill');
    return path;
  };
  try { run({ root, invoke, install }); } finally { rmSync(root, { recursive: true, force: true }); }
}

test('pins provider-neutral links in both harnesses and is byte-idempotent', () => fixture(({ root, invoke, install }) => {
  install('.agents');
  mkdirSync(join(root, '.claude/skills'), { recursive: true });
  symlinkSync('../../.agents/skills/impeccable', join(root, '.claude/skills/impeccable'));
  assert.equal(invoke('pin', 'audit').status, 0);
  const paths = ['.agents', '.claude'].map(h => join(root, h, 'skills/audit/SKILL.md'));
  const contents = paths.map(path => readFileSync(path, 'utf8'));
  for (const [i, content] of contents.entries()) {
    assert.doesNotMatch(content, /\{\{command_prefix\}\}/);
    assert.match(content, /follow its `audit` command with the arguments supplied here/);
    assert.match(content, /description: "Review \\"quoted\\": UI\\nwith a second line\."/);
    const link = content.match(/\]\((\.\.\/[^)]+\/SKILL\.md)\)/)?.[1];
    assert.ok(link && existsSync(resolve(dirname(paths[i]), link)), 'sibling skill link resolves');
  }
  assert.equal(invoke('pin', 'audit').status, 0);
  assert.deepEqual(paths.map(path => readFileSync(path, 'utf8')), contents);
}));

test('links the installed i-impeccable variant', () => fixture(({ root, invoke, install }) => {
  install('.cursor', 'i-impeccable');
  assert.equal(invoke('pin', 'critique').status, 0);
  assert.match(readFileSync(join(root, '.cursor/skills/critique/SKILL.md'), 'utf8'), /\.\.\/i-impeccable\/SKILL\.md/);
}));

test('preserves non-pinned skills during pin and unpin', () => fixture(({ root, invoke, install }) => {
  install('.agents');
  const custom = install('.agents', 'audit');
  const before = readFileSync(join(custom, 'SKILL.md'));
  assert.equal(invoke('pin', 'audit').status, 0);
  assert.equal(invoke('unpin', 'audit').status, 0);
  assert.deepEqual(readFileSync(join(custom, 'SKILL.md')), before);
}));

test('unpins generated shortcuts without removing the source skill and is repeatable', () => fixture(({ root, invoke, install }) => {
  const installed = install('.agents');
  assert.equal(invoke('pin', 'audit').status, 0);
  assert.equal(invoke('unpin', 'audit').status, 0);
  assert.equal(existsSync(join(root, '.agents/skills/audit')), false);
  assert.equal(existsSync(installed), true);
  assert.equal(invoke('unpin', 'audit').status, 0);
}));

test('rejects invalid commands before writing a shortcut', () => fixture(({ root, invoke, install }) => {
  install('.agents');
  assert.equal(invoke('pin', '../unexpected').status, 1);
  assert.equal(existsSync(join(root, '.agents/unexpected')), false);
}));
