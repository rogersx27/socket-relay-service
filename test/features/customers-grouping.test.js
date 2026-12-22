import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupingCustomers as run } from '../../src/features/customers/grouping/service.js';
import { records } from '../../src/features/customers/grouping/fixtures.js';

test('groupingCustomers procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('groupingCustomers rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
