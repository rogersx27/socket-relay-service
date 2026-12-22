import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paginationAgents as run } from '../../src/features/agents/pagination/service.js';
import { records } from '../../src/features/agents/pagination/fixtures.js';

test('paginationAgents procesa los datos de ejemplo', () => {
  assert.equal(run(records, { size: 5 }).length, 5);
});

test('paginationAgents rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
