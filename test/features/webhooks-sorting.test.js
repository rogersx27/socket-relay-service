import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortingWebhooks as run } from '../../src/features/webhooks/sorting/service.js';
import { records } from '../../src/features/webhooks/sorting/fixtures.js';

test('sortingWebhooks procesa los datos de ejemplo', () => {
  assert.ok(run(records, {})[0].amount >= run(records, {})[1].amount);
});

test('sortingWebhooks rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
