import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paginationReactions as run } from '../../src/features/reactions/pagination/service.js';
import { records } from '../../src/features/reactions/pagination/fixtures.js';

test('paginationReactions procesa los datos de ejemplo', () => {
  assert.equal(run(records, { size: 5 }).length, 5);
});

test('paginationReactions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
