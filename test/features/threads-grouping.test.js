import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupingThreads as run } from '../../src/features/threads/grouping/service.js';
import { records } from '../../src/features/threads/grouping/fixtures.js';

test('groupingThreads procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('groupingThreads rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
