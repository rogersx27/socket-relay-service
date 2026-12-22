import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyReportOrders as run } from '../../src/features/orders/daily-report/service.js';
import { records } from '../../src/features/orders/daily-report/fixtures.js';

test('dailyReportOrders procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { day: '2026-11-02' })));
});

test('dailyReportOrders rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
