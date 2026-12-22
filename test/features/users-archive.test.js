import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archiveUsers as run } from '../../src/features/users/archive/service.js';
import { records } from '../../src/features/users/archive/fixtures.js';

test('archiveUsers procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('archiveUsers rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
