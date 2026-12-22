import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filteringMessages as run } from '../../src/features/messages/filtering/service.js';
import { records } from '../../src/features/messages/filtering/fixtures.js';

test('filteringMessages procesa los datos de ejemplo', () => {
  assert.ok(run(records, { status: 'active' }).every((item) => item.status === 'active'));
});

test('filteringMessages rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
