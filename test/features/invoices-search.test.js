import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchInvoices as run } from '../../src/features/invoices/search/service.js';
import { records } from '../../src/features/invoices/search/fixtures.js';

test('searchInvoices procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { term: records[0].name })));
});

test('searchInvoices rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
