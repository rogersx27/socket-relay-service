import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summarySessions as run } from '../../src/features/sessions/summary/service.js';
import { records } from '../../src/features/sessions/summary/fixtures.js';

test('summarySessions procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('summarySessions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
