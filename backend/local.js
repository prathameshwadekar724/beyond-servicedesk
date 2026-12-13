import {randomUUID} from 'node:crypto';
process.env.LOCAL_DEMO='1';
process.env.JWT_SECRET=randomUUID();
process.env.PORT=process.env.DEMO_PORT||'4180';
await import('./server.js');
