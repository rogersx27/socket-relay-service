import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditThreads as run } from '../../src/features/threads/audit/service.js';
import { records } from '../../src/features/threads/audit/fixtures.js';

test('auditThreads procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('auditThreads rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
