import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyReportTickets as run } from '../../src/features/tickets/daily-report/service.js';
import { records } from '../../src/features/tickets/daily-report/fixtures.js';

test('dailyReportTickets procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { day: '2026-11-02' })));
});

test('dailyReportTickets rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
