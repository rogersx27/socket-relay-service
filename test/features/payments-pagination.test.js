import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paginationPayments as run } from '../../src/features/payments/pagination/service.js';
import { records } from '../../src/features/payments/pagination/fixtures.js';

test('paginationPayments procesa los datos de ejemplo', () => {
  assert.equal(run(records, { size: 5 }).length, 5);
});

test('paginationPayments rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
