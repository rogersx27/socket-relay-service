import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditAgents as run } from '../../src/features/agents/audit/service.js';
import { records } from '../../src/features/agents/audit/fixtures.js';

test('auditAgents procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('auditAgents rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
