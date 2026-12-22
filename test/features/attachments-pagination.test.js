import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paginationAttachments as run } from '../../src/features/attachments/pagination/service.js';
import { records } from '../../src/features/attachments/pagination/fixtures.js';

test('paginationAttachments procesa los datos de ejemplo', () => {
  assert.equal(run(records, { size: 5 }).length, 5);
});

test('paginationAttachments rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
