import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summaryInvoices as run } from '../../src/features/invoices/summary/service.js';
import { records } from '../../src/features/invoices/summary/fixtures.js';

test('summaryInvoices procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('summaryInvoices rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
