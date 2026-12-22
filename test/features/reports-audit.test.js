import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditReports as run } from '../../src/features/reports/audit/service.js';
import { records } from '../../src/features/reports/audit/fixtures.js';

test('auditReports procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('auditReports rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
