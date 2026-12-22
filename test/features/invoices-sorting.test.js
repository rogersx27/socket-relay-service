import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortingInvoices as run } from '../../src/features/invoices/sorting/service.js';
import { records } from '../../src/features/invoices/sorting/fixtures.js';

test('sortingInvoices procesa los datos de ejemplo', () => {
  assert.ok(run(records, {})[0].amount >= run(records, {})[1].amount);
});

test('sortingInvoices rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
