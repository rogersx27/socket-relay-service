import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditAlerts as run } from '../../src/features/alerts/audit/service.js';
import { records } from '../../src/features/alerts/audit/fixtures.js';

test('auditAlerts procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('auditAlerts rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
