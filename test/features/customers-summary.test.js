import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summaryCustomers as run } from '../../src/features/customers/summary/service.js';
import { records } from '../../src/features/customers/summary/fixtures.js';

test('summaryCustomers procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('summaryCustomers rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
