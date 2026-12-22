import { test } from 'node:test';
import assert from 'node:assert/strict';
import { balanceOrders as run } from '../../src/features/orders/balance/service.js';
import { records } from '../../src/features/orders/balance/fixtures.js';

test('balanceOrders procesa los datos de ejemplo', () => {
  assert.ok(run(records, {}).total > 0);
});

test('balanceOrders rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
