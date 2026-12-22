import { test } from 'node:test';
import assert from 'node:assert/strict';
import { balanceWebhooks as run } from '../../src/features/webhooks/balance/service.js';
import { records } from '../../src/features/webhooks/balance/fixtures.js';

test('balanceWebhooks procesa los datos de ejemplo', () => {
  assert.ok(run(records, {}).total > 0);
});

test('balanceWebhooks rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
