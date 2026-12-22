import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summaryRooms as run } from '../../src/features/rooms/summary/service.js';
import { records } from '../../src/features/rooms/summary/fixtures.js';

test('summaryRooms procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('summaryRooms rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
