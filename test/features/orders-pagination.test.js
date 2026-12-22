import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paginationOrders as run } from '../../src/features/orders/pagination/service.js';
import { records } from '../../src/features/orders/pagination/fixtures.js';

test('paginationOrders procesa los datos de ejemplo', () => {
  assert.equal(run(records, { size: 5 }).length, 5);
});

test('paginationOrders rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
