import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditAttachments as run } from '../../src/features/attachments/audit/service.js';
import { records } from '../../src/features/attachments/audit/fixtures.js';

test('auditAttachments procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('auditAttachments rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
