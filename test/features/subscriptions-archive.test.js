import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archiveSubscriptions as run } from '../../src/features/subscriptions/archive/service.js';
import { records } from '../../src/features/subscriptions/archive/fixtures.js';

test('archiveSubscriptions procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('archiveSubscriptions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
