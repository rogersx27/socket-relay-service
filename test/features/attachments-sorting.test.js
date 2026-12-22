import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortingAttachments as run } from '../../src/features/attachments/sorting/service.js';
import { records } from '../../src/features/attachments/sorting/fixtures.js';

test('sortingAttachments procesa los datos de ejemplo', () => {
  assert.ok(run(records, {})[0].amount >= run(records, {})[1].amount);
});

test('sortingAttachments rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
