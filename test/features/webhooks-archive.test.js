import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archiveWebhooks as run } from '../../src/features/webhooks/archive/service.js';
import { records } from '../../src/features/webhooks/archive/fixtures.js';

test('archiveWebhooks procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('archiveWebhooks rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
