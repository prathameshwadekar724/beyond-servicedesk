import { randomUUID } from 'node:crypto';
if (!process.env.DEMO_PASSWORD || process.env.DEMO_PASSWORD.length < 14 ||
    Buffer.byteLength(process.env.DEMO_PASSWORD)>72) {
  throw Error('Set DEMO_PASSWORD to a unique password of at least 14 characters and at most 72 bytes.');
}
process.env.LOCAL_DEMO='1';
process.env.HOSTED_DEMO='1';
process.env.DEMO_DB=':memory:';
process.env.JWT_SECRET=randomUUID();
process.env.PORT ||= '4180';
await import('./server.js');
