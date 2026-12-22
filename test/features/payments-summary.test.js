import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summaryPayments as run } from '../../src/features/payments/summary/service.js';
import { records } from '../../src/features/payments/summary/fixtures.js';

test('summaryPayments procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('summaryPayments rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
