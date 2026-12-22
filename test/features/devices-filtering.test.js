import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filteringDevices as run } from '../../src/features/devices/filtering/service.js';
import { records } from '../../src/features/devices/filtering/fixtures.js';

test('filteringDevices procesa los datos de ejemplo', () => {
  assert.ok(run(records, { status: 'active' }).every((item) => item.status === 'active'));
});

test('filteringDevices rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
