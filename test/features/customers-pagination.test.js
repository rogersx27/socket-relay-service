import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paginationCustomers as run } from '../../src/features/customers/pagination/service.js';
import { records } from '../../src/features/customers/pagination/fixtures.js';

test('paginationCustomers procesa los datos de ejemplo', () => {
  assert.equal(run(records, { size: 5 }).length, 5);
});

test('paginationCustomers rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
