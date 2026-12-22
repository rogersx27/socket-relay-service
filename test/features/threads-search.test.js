import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchThreads as run } from '../../src/features/threads/search/service.js';
import { records } from '../../src/features/threads/search/fixtures.js';

test('searchThreads procesa los datos de ejemplo', () => {
  assert.ok(Array.isArray(run(records, { term: records[0].name })));
});

test('searchThreads rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
