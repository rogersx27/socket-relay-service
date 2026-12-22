import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filteringWebhooks as run } from '../../src/features/webhooks/filtering/service.js';
import { records } from '../../src/features/webhooks/filtering/fixtures.js';

test('filteringWebhooks procesa los datos de ejemplo', () => {
  assert.ok(run(records, { status: 'active' }).every((item) => item.status === 'active'));
});

test('filteringWebhooks rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
