import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paginationSessions as run } from '../../src/features/sessions/pagination/service.js';
import { records } from '../../src/features/sessions/pagination/fixtures.js';

test('paginationSessions procesa los datos de ejemplo', () => {
  assert.equal(run(records, { size: 5 }).length, 5);
});

test('paginationSessions rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
