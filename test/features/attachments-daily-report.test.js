import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyReportAttachments as run } from '../../src/features/attachments/daily-report/service.js';
import { records } from '../../src/features/attachments/daily-report/fixtures.js';

test('dailyReportAttachments procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { day: '2026-11-02' })));
});

test('dailyReportAttachments rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
