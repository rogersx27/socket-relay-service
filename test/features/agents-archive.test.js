import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archiveAgents as run } from '../../src/features/agents/archive/service.js';
import { records } from '../../src/features/agents/archive/fixtures.js';

test('archiveAgents procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('archiveAgents rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
