import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupingOrders as run } from '../../src/features/orders/grouping/service.js';
import { records } from '../../src/features/orders/grouping/fixtures.js';

test('groupingOrders procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('groupingOrders rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
