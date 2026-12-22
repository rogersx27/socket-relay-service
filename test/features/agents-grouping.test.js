import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupingAgents as run } from '../../src/features/agents/grouping/service.js';
import { records } from '../../src/features/agents/grouping/fixtures.js';

test('groupingAgents procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('groupingAgents rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
