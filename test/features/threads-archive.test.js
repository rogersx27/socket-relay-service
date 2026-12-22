import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archiveThreads as run } from '../../src/features/threads/archive/service.js';
import { records } from '../../src/features/threads/archive/fixtures.js';

test('archiveThreads procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('archiveThreads rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
