import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summaryReactions as run } from '../../src/features/reactions/summary/service.js';
import { records } from '../../src/features/reactions/summary/fixtures.js';

test('summaryReactions procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('summaryReactions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
