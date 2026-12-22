import { test } from 'node:test';
import assert from 'node:assert/strict';
import { balanceAttachments as run } from '../../src/features/attachments/balance/service.js';
import { records } from '../../src/features/attachments/balance/fixtures.js';

test('balanceAttachments procesa los datos de ejemplo', () => {
  assert.ok(run(records, {}).total > 0);
});

test('balanceAttachments rechaza entradas inválidas', () => {
  assert.throws(() => run(null, {}), /records must be an array/);
});
