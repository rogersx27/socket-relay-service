import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditUsers as run } from '../../src/features/users/audit/service.js';
import { records } from '../../src/features/users/audit/fixtures.js';

test('auditUsers procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('auditUsers rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
