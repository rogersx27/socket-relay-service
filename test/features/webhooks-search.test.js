import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchWebhooks as run } from '../../src/features/webhooks/search/service.js';
import { records } from '../../src/features/webhooks/search/fixtures.js';

test('searchWebhooks procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { term: records[0].name })));
});

test('searchWebhooks rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
