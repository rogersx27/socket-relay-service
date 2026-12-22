import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filteringThreads as run } from '../../src/features/threads/filtering/service.js';
import { records } from '../../src/features/threads/filtering/fixtures.js';

test('filteringThreads procesa los datos de ejemplo', () => {
  assert.ok(run(records, { status: 'active' }).every((item) => item.status === 'active'));
});

test('filteringThreads rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
