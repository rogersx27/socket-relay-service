import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filteringAgents as run } from '../../src/features/agents/filtering/service.js';
import { records } from '../../src/features/agents/filtering/fixtures.js';

test('filteringAgents procesa los datos de ejemplo', () => {
  assert.ok(run(records, { status: 'active' }).every((item) => item.status === 'active'));
});

test('filteringAgents rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
