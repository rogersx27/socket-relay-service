import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summaryAlerts as run } from '../../src/features/alerts/summary/service.js';
import { records } from '../../src/features/alerts/summary/fixtures.js';

test('summaryAlerts procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('summaryAlerts rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
