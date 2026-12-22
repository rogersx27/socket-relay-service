import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditMessages as run } from '../../src/features/messages/audit/service.js';
import { records } from '../../src/features/messages/audit/fixtures.js';

test('auditMessages procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('auditMessages rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
