import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archiveOrders as run } from '../../src/features/orders/archive/service.js';
import { records } from '../../src/features/orders/archive/fixtures.js';

test('archiveOrders procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('archiveOrders rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
