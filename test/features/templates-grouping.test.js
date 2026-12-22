import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupingTemplates as run } from '../../src/features/templates/grouping/service.js';
import { records } from '../../src/features/templates/grouping/fixtures.js';

test('groupingTemplates procesa los datos de ejemplo', () => {
  assert.ok(Object.keys(run(records, {})).length > 0);
});

test('groupingTemplates rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
