import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditSessions as run } from '../../src/features/sessions/audit/service.js';
import { records } from '../../src/features/sessions/audit/fixtures.js';

test('auditSessions procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('auditSessions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
