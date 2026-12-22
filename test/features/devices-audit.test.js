import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditDevices as run } from '../../src/features/devices/audit/service.js';
import { records } from '../../src/features/devices/audit/fixtures.js';

test('auditDevices procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('auditDevices rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
