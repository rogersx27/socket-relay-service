import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortingPayments as run } from '../../src/features/payments/sorting/service.js';
import { records } from '../../src/features/payments/sorting/fixtures.js';

test('sortingPayments procesa los datos de ejemplo', () => {
  assert.ok(run(records, {})[0].amount >= run(records, {})[1].amount);
});

test('sortingPayments rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
