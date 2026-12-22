import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditOrders as run } from '../../src/features/orders/audit/service.js';
import { records } from '../../src/features/orders/audit/fixtures.js';

test('auditOrders procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('auditOrders rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
