import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filteringRooms as run } from '../../src/features/rooms/filtering/service.js';
import { records } from '../../src/features/rooms/filtering/fixtures.js';

test('filteringRooms procesa los datos de ejemplo', () => {
  assert.ok(run(records, { status: 'active' }).every((item) => item.status === 'active'));
});

test('filteringRooms rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
