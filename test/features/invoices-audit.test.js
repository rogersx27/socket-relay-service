import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditInvoices as run } from '../../src/features/invoices/audit/service.js';
import { records } from '../../src/features/invoices/audit/fixtures.js';

test('auditInvoices procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('auditInvoices rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
