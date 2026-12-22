import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditRooms as run } from '../../src/features/rooms/audit/service.js';
import { records } from '../../src/features/rooms/audit/fixtures.js';

test('auditRooms procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('auditRooms rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
