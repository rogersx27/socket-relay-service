import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filteringAlerts as run } from '../../src/features/alerts/filtering/service.js';
import { records } from '../../src/features/alerts/filtering/fixtures.js';

test('filteringAlerts procesa los datos de ejemplo', () => {
  assert.ok(run(records, { status: 'active' }).every((item) => item.status === 'active'));
});

test('filteringAlerts rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
