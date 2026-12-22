import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditPayments as run } from '../../src/features/payments/audit/service.js';
import { records } from '../../src/features/payments/audit/fixtures.js';

test('auditPayments procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('auditPayments rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
