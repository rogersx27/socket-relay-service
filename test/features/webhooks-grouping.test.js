import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupingWebhooks as run } from '../../src/features/webhooks/grouping/service.js';
import { records } from '../../src/features/webhooks/grouping/fixtures.js';

test('groupingWebhooks procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('groupingWebhooks rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
