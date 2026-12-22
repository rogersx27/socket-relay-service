import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filteringReactions as run } from '../../src/features/reactions/filtering/service.js';
import { records } from '../../src/features/reactions/filtering/fixtures.js';

test('filteringReactions procesa los datos de ejemplo', () => {
  assert.ok(run(records, { status: 'active' }).every((item) => item.status === 'active'));
});

test('filteringReactions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
