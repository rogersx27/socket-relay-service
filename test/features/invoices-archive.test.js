import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archiveInvoices as run } from '../../src/features/invoices/archive/service.js';
import { records } from '../../src/features/invoices/archive/fixtures.js';

test('archiveInvoices procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('archiveInvoices rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
