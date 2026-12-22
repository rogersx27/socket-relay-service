import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archiveAttachments as run } from '../../src/features/attachments/archive/service.js';
import { records } from '../../src/features/attachments/archive/fixtures.js';

test('archiveAttachments procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('archiveAttachments rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
