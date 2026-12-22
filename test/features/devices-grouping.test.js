import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupingDevices as run } from '../../src/features/devices/grouping/service.js';
import { records } from '../../src/features/devices/grouping/fixtures.js';

test('groupingDevices procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('groupingDevices rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
