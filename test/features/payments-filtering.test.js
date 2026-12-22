import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filteringPayments as run } from '../../src/features/payments/filtering/service.js';
import { records } from '../../src/features/payments/filtering/fixtures.js';

test('filteringPayments procesa los datos de ejemplo', () => {
  assert.ok(run(records, { status: 'active' }).every((item) => item.status === 'active'));
});

test('filteringPayments rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
