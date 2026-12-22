import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summaryUsers as run } from '../../src/features/users/summary/service.js';
import { records } from '../../src/features/users/summary/fixtures.js';

test('summaryUsers procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('summaryUsers rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
