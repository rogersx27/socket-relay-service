import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyReportInvoices as run } from '../../src/features/invoices/daily-report/service.js';
import { records } from '../../src/features/invoices/daily-report/fixtures.js';

test('dailyReportInvoices procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { day: '2026-11-02' })));
});

test('dailyReportInvoices rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
