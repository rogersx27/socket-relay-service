import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditCustomers as run } from '../../src/features/customers/audit/service.js';
import { records } from '../../src/features/customers/audit/fixtures.js';

test('auditCustomers procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('auditCustomers rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
