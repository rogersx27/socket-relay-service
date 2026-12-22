import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupingPayments as run } from '../../src/features/payments/grouping/service.js';
import { records } from '../../src/features/payments/grouping/fixtures.js';

test('groupingPayments procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('groupingPayments rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
