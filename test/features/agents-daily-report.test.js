import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyReportAgents as run } from '../../src/features/agents/daily-report/service.js';
import { records } from '../../src/features/agents/daily-report/fixtures.js';

test('dailyReportAgents procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { day: '2026-11-02' })));
});

test('dailyReportAgents rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
