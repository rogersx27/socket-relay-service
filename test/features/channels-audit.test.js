import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditChannels as run } from '../../src/features/channels/audit/service.js';
import { records } from '../../src/features/channels/audit/fixtures.js';

test('auditChannels procesa los datos de ejemplo', () => {
  assert.equal(run(records, {}).length, records.length);
});

test('auditChannels rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
