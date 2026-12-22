import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paginationTemplates as run } from '../../src/features/templates/pagination/service.js';
import { records } from '../../src/features/templates/pagination/fixtures.js';

test('paginationTemplates procesa los datos de ejemplo', () => {
  assert.equal(run(records, { size: 5 }).length, 5);
});

test('paginationTemplates rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
