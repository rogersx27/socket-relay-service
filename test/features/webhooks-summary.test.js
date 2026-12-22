import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summaryWebhooks as run } from '../../src/features/webhooks/summary/service.js';
import { records } from '../../src/features/webhooks/summary/fixtures.js';

test('summaryWebhooks procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('summaryWebhooks rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
