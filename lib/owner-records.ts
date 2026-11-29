import 'server-only';
import { createDecipheriv } from 'node:crypto';
import encrypted from '@/data/owner-ledger.enc.json';
import type { OwnerLedger, OwnerRecord } from './collection-types';
interface Envelope {
  version: 1;
  iv: string;
  tag: string;
  ciphertext: string;
}
/** Only call after requireOwner(). The public collection never imports this module. */
export function getOwnerRecords(): Record<string, OwnerRecord> {
  if (!encrypted)
    return {};
  const envelope = encrypted as unknown as Envelope;
  const key = process.env.OWNER_LEDGER_KEY;
  if (!key || !/^[a-f0-9]{64}$/i.test(key))
    throw new Error('Private ledger key is unavailable.');
  if (envelope.version !== 1)
    throw new Error('Unsupported private ledger version.');
  const decipher = createDecipheriv('aes-256-gcm', Buffer.from(key, 'hex'), Buffer.from(envelope.iv, 'base64'));
  decipher.setAuthTag(Buffer.from(envelope.tag, 'base64'));
  const plain = Buffer.concat([decipher.update(Buffer.from(envelope.ciphertext, 'base64')), decipher.final()]);
  const ledger = JSON.parse(plain.toString('utf8')) as OwnerLedger;
  if (ledger.currency !== 'USD' || !ledger.records || typeof ledger.records !== 'object')
    throw new Error('Invalid private ledger.');
  return ledger.records;
}
