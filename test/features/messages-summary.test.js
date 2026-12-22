import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summaryMessages as run } from '../../src/features/messages/summary/service.js';
import { records } from '../../src/features/messages/summary/fixtures.js';

test('summaryMessages procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('summaryMessages rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
