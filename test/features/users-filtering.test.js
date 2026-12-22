import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filteringUsers as run } from '../../src/features/users/filtering/service.js';
import { records } from '../../src/features/users/filtering/fixtures.js';

test('filteringUsers procesa los datos de ejemplo', () => {
  assert.ok(run(records, { status: 'active' }).every((item) => item.status === 'active'));
});

test('filteringUsers rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
