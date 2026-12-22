import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortingCustomers as run } from '../../src/features/customers/sorting/service.js';
import { records } from '../../src/features/customers/sorting/fixtures.js';

test('sortingCustomers procesa los datos de ejemplo', () => {
  assert.ok(run(records, {})[0].amount >= run(records, {})[1].amount);
});

test('sortingCustomers rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
