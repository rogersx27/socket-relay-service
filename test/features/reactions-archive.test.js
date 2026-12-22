import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archiveReactions as run } from '../../src/features/reactions/archive/service.js';
import { records } from '../../src/features/reactions/archive/fixtures.js';

test('archiveReactions procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('archiveReactions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
