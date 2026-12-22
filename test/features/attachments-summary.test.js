import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summaryAttachments as run } from '../../src/features/attachments/summary/service.js';
import { records } from '../../src/features/attachments/summary/fixtures.js';

test('summaryAttachments procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('summaryAttachments rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
