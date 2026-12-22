import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summaryThreads as run } from '../../src/features/threads/summary/service.js';
import { records } from '../../src/features/threads/summary/fixtures.js';

test('summaryThreads procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('summaryThreads rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
