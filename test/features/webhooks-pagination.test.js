import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paginationWebhooks as run } from '../../src/features/webhooks/pagination/service.js';
import { records } from '../../src/features/webhooks/pagination/fixtures.js';

test('paginationWebhooks procesa los datos de ejemplo', () => {
  assert.equal(run(records, { size: 5 }).length, 5);
});

test('paginationWebhooks rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
