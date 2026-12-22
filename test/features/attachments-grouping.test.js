import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupingAttachments as run } from '../../src/features/attachments/grouping/service.js';
import { records } from '../../src/features/attachments/grouping/fixtures.js';

test('groupingAttachments procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('groupingAttachments rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
