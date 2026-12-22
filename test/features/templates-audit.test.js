import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditTemplates as run } from '../../src/features/templates/audit/service.js';
import { records } from '../../src/features/templates/audit/fixtures.js';

test('auditTemplates procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('auditTemplates rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
