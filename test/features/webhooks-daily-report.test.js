import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyReportWebhooks as run } from '../../src/features/webhooks/daily-report/service.js';
import { records } from '../../src/features/webhooks/daily-report/fixtures.js';

test('dailyReportWebhooks procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { day: '2026-11-02' })));
});

test('dailyReportWebhooks rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
