import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filteringInvoices as run } from '../../src/features/invoices/filtering/service.js';
import { records } from '../../src/features/invoices/filtering/fixtures.js';

test('filteringInvoices procesa los datos de ejemplo', () => {
  assert.ok(run(records, { status: 'active' }).every((item) => item.status === 'active'));
});

test('filteringInvoices rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
