import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyReportDevices as run } from '../../src/features/devices/daily-report/service.js';
import { records } from '../../src/features/devices/daily-report/fixtures.js';

test('dailyReportDevices procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { day: '2026-11-02' })));
});

test('dailyReportDevices rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
