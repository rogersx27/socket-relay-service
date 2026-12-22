import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditSubscriptions as run } from '../../src/features/subscriptions/audit/service.js';
import { records } from '../../src/features/subscriptions/audit/fixtures.js';

test('auditSubscriptions procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('auditSubscriptions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
