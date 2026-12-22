import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupingAlerts as run } from '../../src/features/alerts/grouping/service.js';
import { records } from '../../src/features/alerts/grouping/fixtures.js';

test('groupingAlerts procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('groupingAlerts rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
