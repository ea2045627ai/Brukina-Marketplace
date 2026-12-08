import assert from 'node:assert/strict';
import test from 'node:test';
import { arkeselWebhookSchema } from '../src/utils/webhookSchema.js';

test('Arkesel webhook schema requires the payment identity and status fields', () => {
  assert.deepEqual(arkeselWebhookSchema.required, [
    'transaction_id',
    'status',
    'amount',
    'reference'
  ]);
});

test('Arkesel webhook schema constrains status and field types', () => {
  assert.deepEqual(arkeselWebhookSchema.properties.status, {
    type: 'string',
    enum: ['success', 'failed']
  });
  assert.equal(arkeselWebhookSchema.properties.transaction_id.type, 'string');
  assert.equal(arkeselWebhookSchema.properties.amount.type, 'number');
  assert.equal(arkeselWebhookSchema.properties.reference.type, 'string');
});
