import { test } from 'node:test';
import assert from 'node:assert/strict';
import { balancePayments as run } from '../../src/features/payments/balance/service.js';
import { records } from '../../src/features/payments/balance/fixtures.js';

test('balancePayments procesa los datos de ejemplo', () => {
  assert.ok(run(records, {}).total > 0);
});

test('balancePayments rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
