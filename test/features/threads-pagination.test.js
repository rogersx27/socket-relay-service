import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paginationThreads as run } from '../../src/features/threads/pagination/service.js';
import { records } from '../../src/features/threads/pagination/fixtures.js';

test('paginationThreads procesa los datos de ejemplo', () => {
  assert.equal(run(records, { size: 5 }).length, 5);
});

test('paginationThreads rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
