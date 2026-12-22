import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archiveAlerts as run } from '../../src/features/alerts/archive/service.js';
import { records } from '../../src/features/alerts/archive/fixtures.js';

test('archiveAlerts procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('archiveAlerts rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
