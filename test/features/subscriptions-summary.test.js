import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summarySubscriptions as run } from '../../src/features/subscriptions/summary/service.js';
import { records } from '../../src/features/subscriptions/summary/fixtures.js';

test('summarySubscriptions procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('summarySubscriptions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
