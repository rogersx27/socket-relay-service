import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupingInvoices as run } from '../../src/features/invoices/grouping/service.js';
import { records } from '../../src/features/invoices/grouping/fixtures.js';

test('groupingInvoices procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('groupingInvoices rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
