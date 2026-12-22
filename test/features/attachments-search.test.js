import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchAttachments as run } from '../../src/features/attachments/search/service.js';
import { records } from '../../src/features/attachments/search/fixtures.js';

test('searchAttachments procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { term: records[0].name })));
});

test('searchAttachments rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
