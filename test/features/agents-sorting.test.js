import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortingAgents as run } from '../../src/features/agents/sorting/service.js';
import { records } from '../../src/features/agents/sorting/fixtures.js';

test('sortingAgents procesa los datos de ejemplo', () => {
  assert.ok(run(records, {})[0].amount >= run(records, {})[1].amount);
});

test('sortingAgents rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
