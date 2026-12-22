import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filteringCustomers as run } from '../../src/features/customers/filtering/service.js';
import { records } from '../../src/features/customers/filtering/fixtures.js';

test('filteringCustomers procesa los datos de ejemplo', () => {
  assert.ok(run(records, { status: 'active' }).every((item) => item.status === 'active'));
});

test('filteringCustomers rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
