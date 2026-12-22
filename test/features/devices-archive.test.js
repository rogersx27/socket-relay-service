import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archiveDevices as run } from '../../src/features/devices/archive/service.js';
import { records } from '../../src/features/devices/archive/fixtures.js';

test('archiveDevices procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('archiveDevices rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
