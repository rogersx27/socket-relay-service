import { test } from 'node:test';
import assert from 'node:assert/strict';
import { balanceInvoices as run } from '../../src/features/invoices/balance/service.js';
import { records } from '../../src/features/invoices/balance/fixtures.js';

test('balanceInvoices procesa los datos de ejemplo', () => {
  assert.ok(run(records, {}).total > 0);
});

test('balanceInvoices rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
