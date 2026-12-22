import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortingThreads as run } from '../../src/features/threads/sorting/service.js';
import { records } from '../../src/features/threads/sorting/fixtures.js';

test('sortingThreads procesa los datos de ejemplo', () => {
  assert.ok(run(records, {})[0].amount >= run(records, {})[1].amount);
});

test('sortingThreads rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
