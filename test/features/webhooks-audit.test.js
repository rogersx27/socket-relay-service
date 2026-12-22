import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditWebhooks as run } from '../../src/features/webhooks/audit/service.js';
import { records } from '../../src/features/webhooks/audit/fixtures.js';

test('auditWebhooks procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('auditWebhooks rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
