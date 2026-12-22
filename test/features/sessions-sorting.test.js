import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortingSessions as run } from '../../src/features/sessions/sorting/service.js';
import { records } from '../../src/features/sessions/sorting/fixtures.js';

test('sortingSessions procesa los datos de ejemplo', () => {
  assert.ok(run(records, {})[0].amount >= run(records, {})[1].amount);
});

test('sortingSessions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
