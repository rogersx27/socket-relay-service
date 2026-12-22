import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paginationInvoices as run } from '../../src/features/invoices/pagination/service.js';
import { records } from '../../src/features/invoices/pagination/fixtures.js';

test('paginationInvoices procesa los datos de ejemplo', () => {
  assert.equal(run(records, { size: 5 }).length, 5);
});

test('paginationInvoices rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
