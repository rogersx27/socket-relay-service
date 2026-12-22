import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyReportPayments as run } from '../../src/features/payments/daily-report/service.js';
import { records } from '../../src/features/payments/daily-report/fixtures.js';

test('dailyReportPayments procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { day: '2026-11-02' })));
});

test('dailyReportPayments rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
