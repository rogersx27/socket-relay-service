import { test } from 'node:test';
import assert from 'node:assert/strict';
import { balanceAlerts as run } from '../../src/features/alerts/balance/service.js';
import { records } from '../../src/features/alerts/balance/fixtures.js';

test('balanceAlerts procesa los datos de ejemplo', () => {
  assert.ok(run(records, {}).total > 0);
});

test('balanceAlerts rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
