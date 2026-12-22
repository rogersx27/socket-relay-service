import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archiveTemplates as run } from '../../src/features/templates/archive/service.js';
import { records } from '../../src/features/templates/archive/fixtures.js';

test('archiveTemplates procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('archiveTemplates rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
