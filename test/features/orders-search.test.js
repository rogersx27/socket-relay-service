import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchOrders as run } from '../../src/features/orders/search/service.js';
import { records } from '../../src/features/orders/search/fixtures.js';

test('searchOrders procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { term: records[0].name })));
});

test('searchOrders rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
