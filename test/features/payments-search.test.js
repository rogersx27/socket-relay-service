import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchPayments as run } from '../../src/features/payments/search/service.js';
import { records } from '../../src/features/payments/search/fixtures.js';

test('searchPayments procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { term: records[0].name })));
});

test('searchPayments rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
