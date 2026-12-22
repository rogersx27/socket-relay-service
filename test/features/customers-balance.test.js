import { test } from 'node:test';
import assert from 'node:assert/strict';
import { balanceCustomers as run } from '../../src/features/customers/balance/service.js';
import { records } from '../../src/features/customers/balance/fixtures.js';

test('balanceCustomers procesa los datos de ejemplo', () => {
  assert.ok(run(records, {}).total > 0);
});

test('balanceCustomers rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
