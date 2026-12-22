import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filteringSessions as run } from '../../src/features/sessions/filtering/service.js';
import { records } from '../../src/features/sessions/filtering/fixtures.js';

test('filteringSessions procesa los datos de ejemplo', () => {
  assert.ok(run(records, { status: 'active' }).every((item) => item.status === 'active'));
});

test('filteringSessions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
