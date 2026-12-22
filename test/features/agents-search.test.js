import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchAgents as run } from '../../src/features/agents/search/service.js';
import { records } from '../../src/features/agents/search/fixtures.js';

test('searchAgents procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { term: records[0].name })));
});

test('searchAgents rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
