import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupingSessions as run } from '../../src/features/sessions/grouping/service.js';
import { records } from '../../src/features/sessions/grouping/fixtures.js';

test('groupingSessions procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('groupingSessions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
