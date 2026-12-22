import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filteringAttachments as run } from '../../src/features/attachments/filtering/service.js';
import { records } from '../../src/features/attachments/filtering/fixtures.js';

test('filteringAttachments procesa los datos de ejemplo', () => {
  assert.ok(run(records, { status: 'active' }).every((item) => item.status === 'active'));
});

test('filteringAttachments rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
