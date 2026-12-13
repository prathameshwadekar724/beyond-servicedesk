import {db} from './db.js';
import bcrypt from 'bcryptjs';
for(const role of ['manager','coordinator','technician']) await db.execute('INSERT IGNORE INTO users(name,email,password_hash,role) VALUES(?,?,?,?)',[role,`${role}@demo.local`,await bcrypt.hash('Demo123!',12),role]);
await db.end();
