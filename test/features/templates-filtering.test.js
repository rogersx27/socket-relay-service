import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filteringTemplates as run } from '../../src/features/templates/filtering/service.js';
import { records } from '../../src/features/templates/filtering/fixtures.js';

test('filteringTemplates procesa los datos de ejemplo', () => {
  assert.ok(run(records, { status: 'active' }).every((item) => item.status === 'active'));
});

test('filteringTemplates rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
