import { test } from 'node:test';
import assert from 'node:assert/strict';
import { balanceSubscriptions as run } from '../../src/features/subscriptions/balance/service.js';
import { records } from '../../src/features/subscriptions/balance/fixtures.js';

test('balanceSubscriptions procesa los datos de ejemplo', () => {
  assert.ok(run(records, {}).total > 0);
});

test('balanceSubscriptions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
