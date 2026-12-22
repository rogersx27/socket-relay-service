import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summaryAgents as run } from '../../src/features/agents/summary/service.js';
import { records } from '../../src/features/agents/summary/fixtures.js';

test('summaryAgents procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('summaryAgents rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
