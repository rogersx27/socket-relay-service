import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyReportCustomers as run } from '../../src/features/customers/daily-report/service.js';
import { records } from '../../src/features/customers/daily-report/fixtures.js';

test('dailyReportCustomers procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { day: '2026-11-02' })));
});

test('dailyReportCustomers rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
