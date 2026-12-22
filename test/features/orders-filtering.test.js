import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filteringOrders as run } from '../../src/features/orders/filtering/service.js';
import { records } from '../../src/features/orders/filtering/fixtures.js';

test('filteringOrders procesa los datos de ejemplo', () => {
  assert.ok(run(records, { status: 'active' }).every((item) => item.status === 'active'));
});

test('filteringOrders rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
